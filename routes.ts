import { readdir } from "node:fs/promises";
import { join, resolve } from "@std/path";
import { pathToRoute } from "./utils.ts";
import type { HonoLike } from "./types.ts";

/**
 * Recursively loads and mounts Hono routes from a specified directory.
 * Each file may default export a request handler function.
 * The file structure is mapped to the route path, with 'index' files resolving to the parent directory.
 * Supports '.ts', '.js', '.jsx', and '.tsx' extensions.
 *
 * @example Usage
 * ```js
 * await routeRoutes(app, {
 *  root: "./routes
 *  resolver: url => import(url)
 * "});
 * ```
 * @example Route
 * ```js
 * export default c => c.text("Home");
 * app.get("/page", c => c.text('Page'));
 * ```
 */
export async function routeRoutes(
  app: HonoLike,
  options: { root: string; resolver: (path: string) => Promise<any> },
) {
  const exts = ["ts", "js", "jsx", "tsx"];

  let entries = (await readdir(options.root, { recursive: true, withFileTypes: true }))
    .filter((entry) =>
      entry.isFile() && exts.some((ext) => entry.name.endsWith(`.${ext}`))
    )
    .map((entry) => join(entry.parentPath, entry.name));

  // Ensures [slug] paths at end, preventing conflicts
  entries = entries.sort((a, b) => b.localeCompare(a));

  for (const entryPath of entries) {
    const filePath = resolve(entryPath);
    const routePath = pathToRoute(filePath, options.root);

    try {
      const exports = await options.resolver(`file://${filePath}`);

      if (typeof exports.default === "function") {
        app.all(routePath, (c: unknown) => exports.default(c));
      }
    } catch (e) {
      throw new Error("Error loading route at " + filePath, { cause: e });
    }
  }
}
