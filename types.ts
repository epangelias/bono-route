export type MiddlewareHandler = (
  c: { req: { raw: Request } },
  next: () => Promise<void>,
) => Promise<Response | void>;

export type HonoContext = {
  req: { url: string; header: (name: string) => string | undefined };
  // deno-lint-ignore no-explicit-any
  html: (html: string, status?: any) => Response | Promise<Response>;
};

type MaybeResponse = Response | Promise<Response>;

export type HonoLike = {
  all: (path: string, handler: (c: unknown) => unknown) => unknown;
  notFound: (handler: () => MaybeResponse) => unknown;
  onError: (handler: (err: Error, c: HonoContext) => MaybeResponse) => unknown;
};
