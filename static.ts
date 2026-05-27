import { serveDir, ServeDirOptions } from "@std/http/file-server";
import type { MiddlewareHandler } from "./types.ts";

type RouteStaticOptions = ServeDirOptions & { dev?: boolean; root: string };

/**
 * Route static files using
 *
 * Catches first hour, then revalidates
 *
 * @example Usage
 * ```ts
 * app.use(routeStatic({root: "./public"}));
 * ```
 */
export function routeStatic(options: RouteStaticOptions): MiddlewareHandler {
  return async (c, next) => {
    const cacheHeader = options.dev
      ? "Cache-Control: no-cache"
      : "Cache-Control: max-age=3600";

    const res = await serveDir(c.req.raw, {
      showIndex: true,
      fsRoot: options.root,
      quiet: true,
      headers: [cacheHeader],
      ...options,
    });

    if (res.status == 404) return next();

    return res;
  };
}
