import { HTTPException } from "@hono/hono/http-exception";
import { STATUS_CODE, STATUS_TEXT } from "@std/http/status";
import type { HonoContext, HonoLike } from "./types.ts";
import { displayError } from "./utils.ts";

export function routeErrors(
  app: HonoLike,
  handler: (
    c: HonoContext,
    { title, status }: { title: string; status: number },
  ) => Promise<Response>,
) {
  app.notFound(() => {
    throw new HTTPException(STATUS_CODE.NotFound, {
      message: "Page Not Found",
    });
  });
  app.onError(async (err, c) => {
    let title = "Internal Server Error";
    let status = 500;

    if (err instanceof HTTPException) {
      title = err.message ||
        STATUS_TEXT[err.status as keyof typeof STATUS_TEXT];
      status = err.status;
      err.message = title;
      if (err.cause instanceof Error) displayError(err, c.req.url);
    } else {
      displayError(err, c.req.url);
    }

    if (!c.req.header("Accept")?.includes("text/html")) {
      return new Response(title, { status });
    }

    return await handler(c, { title, status });
  });
}
