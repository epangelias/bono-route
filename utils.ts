import { parse } from "@std/path/parse";
import { relative } from "@std/path/relative";
import { join } from "@std/path/join";
import { bold, red, yellow } from "@std/fmt/colors";

export function pathToRoute(path: string, root: string) {
  const { name, dir } = parse(relative(root, path));
  let route = name === "index" ? dir : join(dir, name);
  route = route.replaceAll(/(?<=^|\/)\[([^\]]+)\](?=$|\/)/g, ":$1"); // Replace slug [slug] => :slug
  return `/${route}`;
}

export function displayError(err: Error, url?: string) {
  err.message = bold(err.message);
  err.stack = err.stack ? red(err.stack) : "";
  if (url) err.stack += `\n    ${red("at")} ${yellow(url)}`;
  console.error(err);
}
