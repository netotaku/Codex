import type { Observation } from "./weather";
const day = 86400000;
export type State = {
  calls: { at: number; cost: number }[];
  until: number;
  blocked?: string;
  observation?: Observation;
  location?: string;
};
export function reserve(
  last: State | null,
  now: number,
  interval: number,
  budget: number,
  revision: string,
): State | null {
  const calls = last?.calls.filter((c) => now - c.at < day) ?? [];
  if (
    last?.blocked === revision ||
    now < (last?.until ?? 0) ||
    !(interval > 0) ||
    !Number.isSafeInteger(budget)
  )
    return null;
  const cost = calls.at(-1)?.cost ?? 1;
  if (calls.reduce((total, c) => total + c.cost, 0) + cost > budget)
    return null;
  return {
    ...last,
    blocked: undefined,
    calls: [...calls, { at: now, cost }],
    until: now + interval * 60000,
  };
}
function reset(raw: string | null, now: number) {
  if (!raw) return 0;
  if (/^\d+$/.test(raw)) {
    const n = Number(raw);
    return n >= 1e12 ? n : n >= 1e9 ? n * 1000 : now + n * 1000;
  }
  return Date.parse(raw) || 0;
}
export function account(
  state: State,
  response: Response,
  now: number,
  revision: string,
) {
  const { headers, status } = response;
  const cost = Math.max(
    1,
    Math.ceil(Number(headers.get("X-Cost-Tokens")) || 1),
  );
  state.calls.at(-1)!.cost = cost;
  if (status === 401 || status === 403) state.blocked = revision;
  const retry = reset(headers.get("Retry-After"), now);
  state.until = Math.max(state.until, retry);
  for (const unit of ["Minute", "Period"]) {
    const left = headers.get("X-RateLimit-Remaining-" + unit);
    if (status === 429 || (left !== null && Number(left) < cost)) {
      const next = reset(headers.get("X-RateLimit-Reset-" + unit), now);
      state.until = Math.max(
        state.until,
        next || retry || now + (unit === "Minute" ? 60000 : day),
      );
    }
  }
}
