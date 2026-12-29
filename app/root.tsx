import type { ReactNode } from "react";
import {
  isRouteErrorResponse,
  Links,
  Meta,
  Outlet,
  Scripts,
  ScrollRestoration,
} from "react-router";
import type { Route } from "./+types/root";
import { SiteFooter } from "./components/site-footer";
import { SiteHeader } from "./components/site-header";
import "./app.css";

export const links: Route.LinksFunction = () => [
  { rel: "icon", href: "/favicon.svg", type: "image/svg+xml" },
];

// Visitors who type any other address, including a section such as
// /#technology, start at the top of the homepage. Links from other sites and
// from our own pages, reloading, and going back all keep the page.
// This runs in the head, before anything is painted, so nothing flashes.
//
// A typed address has no referrer. Neither do bookmarks or links in some email
// apps, and browsers can't tell these apart, so they also start at the homepage.
//
// Typing a section address while already on the site does not load a new page,
// so popstate catches it. The router gives its own history entries a state, and
// typed ones have none. Links clicked before the router loads have none either,
// so a popstate straight after a click is left alone. #main is the "Skip to
// content" link, which can also be returned to with the back button.
const enterAtHome = `
if (location.pathname + location.hash !== "/" && performance.getEntriesByType("navigation")[0]?.type === "navigate" && !document.referrer) location.replace("/");
let clickedAt = -Infinity;
addEventListener("click", () => { clickedAt = performance.now(); }, true);
addEventListener("popstate", () => {
  if (!history.state && location.hash && location.hash !== "#main" && performance.now() - clickedAt > 500) location.replace("/");
});`;

export function Layout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <script
          // biome-ignore lint/security/noDangerouslySetInnerHtml: constant script with no user input
          dangerouslySetInnerHTML={{ __html: enterAtHome }}
        />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <Meta />
        <Links />
      </head>
      <body>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:z-20 focus:bg-white focus:p-3"
        >
          Skip to content
        </a>
        <SiteHeader />
        <main id="main" tabIndex={-1}>
          {children}
        </main>
        <SiteFooter />
        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  );
}

export default function App() {
  return <Outlet />;
}

export function HydrateFallback() {
  return <p className="mx-auto max-w-6xl px-5 py-24">Loading…</p>;
}

export function ErrorBoundary({ error }: Route.ErrorBoundaryProps) {
  const notFound = isRouteErrorResponse(error) && error.status === 404;
  return (
    <div className="mx-auto max-w-6xl px-5 py-24">
      <h1 className="text-4xl font-bold">
        {notFound ? "Page not found" : "Something went wrong"}
      </h1>
      <p className="mt-4">
        <a className="underline" href="/">
          Go to the homepage
        </a>
      </p>
    </div>
  );
}
