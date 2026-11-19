import type { ApiResponse } from "./types";

/** Helpers para que todos los Route Handlers respondan con la misma forma */
export function ok<T>(data: T, init?: ResponseInit) {
  return Response.json({ ok: true, data } satisfies ApiResponse<T>, init);
}

export function fail(error: string, status: number) {
  return Response.json({ ok: false, error } satisfies ApiResponse<never>, { status });
}
