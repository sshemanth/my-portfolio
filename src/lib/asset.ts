const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

/** Prefix a file in `public/` with the deploy base path (empty on a root domain). */
export const asset = (path: string) => `${base}/${path.replace(/^\//, "")}`;

/** Prefix an internal route for places where next/link is not doing it (meta refresh, plain anchors). */
export const route = (path: string) => `${base}${path.startsWith("/") ? path : `/${path}`}`;
