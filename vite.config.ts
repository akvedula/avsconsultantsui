import { existsSync } from "node:fs";
import { extname, join } from "node:path";
import { reactRouter } from "@react-router/dev/vite";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig, type Plugin } from "vite";

/**
 * Makes `npm run preview` serve prerendered pages the way CloudFront will:
 * /about returns about/index.html, and unknown pages return the not found page.
 */
function prerenderedPreview(): Plugin {
  return {
    name: "prerendered-preview",
    configurePreviewServer(server) {
      server.middlewares.use((req, _res, next) => {
        const { pathname } = new URL(req.url ?? "/", "http://localhost");
        if (extname(pathname) === "") {
          const page = join(pathname, "index.html");
          const known = existsSync(join("build/client", page));
          req.url = known ? page : "/404/index.html";
        }
        next();
      });
    },
  };
}

export default defineConfig({
  plugins: [tailwindcss(), reactRouter(), prerenderedPreview()],
});
