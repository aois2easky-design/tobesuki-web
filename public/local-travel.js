import {details} from "./trip-tools.js";

const maxLegMeters = 25_000;
const maxLegSeconds = 35 * 60;
const maxTripMeters = 65_000;
const maxTripSeconds = 100 * 60;
const maxStops = 3;
const shortlistSize = 3;

export function usablePoint(point) {
  return !!point && Number.isFinite(point.lat) && Number.isFinite(point.lng) &&
    Math.abs(point.lat) <= 90 && Math.abs(point.lng) <= 180 &&
    (!point.id || point.locationPrecision === "address" && !details[point.id]?.onlineOnly &&
      !details[point.id]?.visitUnverified);
}

function routeIsUsable(route, pointCount) {
  return !!route && route.legs?.length === pointCount - 1 &&
    Number.isFinite(route.distance) && route.distance >= 0 &&
    Number.isFinite(route.duration) && route.duration >= 0 &&
    route.legs.every(leg => Number.isFinite(leg.distance) && leg.distance >= 0 &&
      leg.distance <= maxLegMeters && Number.isFinite(leg.duration) && leg.duration >= 0 &&
      leg.duration <= maxLegSeconds && leg.steps?.length > 0 &&
      leg.steps.every(step => step.mode === "driving"));
}

function nearestCandidates(origin, stores, distance, excluded = new Set()) {
  return stores.filter(store => store.id !== origin.id && !excluded.has(store.id) && usablePoint(store))
    .map(target => ({target, km: distance(origin,target)}))
    .filter(({km}) => Number.isFinite(km) && km <= maxLegMeters / 1000)
    .sort((a,b) => a.km - b.km).slice(0,shortlistSize).map(({target}) => target);
}

// Limit duplicate calls from opening the same drawer or map view.
export function createLocalPlanner(loadRoute, distance) {
  const cache = new Map();
  async function checked(points) {
    const key = points.map(({lat,lng}) => lat.toFixed(5) + "," + lng.toFixed(5)).join(";");
    const existing = cache.get(key);
    if (existing?.expires > Date.now()) return existing.result;
    const result = Promise.resolve().then(()=>loadRoute(points)).catch(()=>null);
    if (cache.size >= 80) cache.delete(cache.keys().next().value);
    cache.set(key,{result,expires:Date.now()+120_000});
    const route = await result;
    if (!route && cache.get(key)?.result === result) cache.delete(key);
    return route;
  }

  async function nearby(origin, stores) {
    if (!usablePoint(origin)) return [];
    const candidates = nearestCandidates(origin,stores,distance);
    const results = await Promise.all(candidates.map(async target => {
      const route = await checked([origin,target]);
      return routeIsUsable(route,2)?{target,route}:null;
    }));
    return results.filter(Boolean).sort((a,b)=>a.route.duration-b.route.duration);
  }

  async function next(origin, stores) {
    if (!usablePoint(origin)) return null;
    const relation = details[origin.id]?.next;
    const linked = stores.find(store=>store.id===relation?.id);
    if (usablePoint(linked) && distance(origin,linked) <= maxLegMeters / 1000) {
      const route = await checked([origin,linked]);
      if (routeIsUsable(route,2)) return {target:linked,route,reason:relation.reason,verified:true};
    }
    const [closest] = await nearby(origin,stores);
    return closest ? {...closest,reason:"車で立ち寄りやすい近隣の一軒です。",verified:false} : null;
  }

  async function suggest(origin, initialStops, stores) {
    if (!usablePoint(origin)) return null;
    const stops = [...initialStops];
    let lastRoute = null;
    while (stops.length < maxStops) {
      const from = stops.at(-1) || origin;
      const candidates = nearestCandidates(from, stores, distance, new Set(stops.map(stop=>stop.id)));
      let accepted = false;
      for (const candidate of candidates) {
        const itinerary = [origin,...stops.filter(stop=>stop.id!==origin.id),candidate,origin];
        const route = await checked(itinerary);
        if (!routeIsUsable(route,itinerary.length) || route.distance > maxTripMeters || route.duration > maxTripSeconds) continue;
        stops.push(candidate);
        lastRoute = route;
        accepted = true;
        break;
      }
      if (!accepted) break;
    }
    return lastRoute ? {stops,route:lastRoute} : null;
  }

  return {nearby,next,suggest};
}
