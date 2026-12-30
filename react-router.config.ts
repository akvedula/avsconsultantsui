import type { Config } from "@react-router/dev/config";

export default {
  ssr: false,
  // /404 has no route of its own, so it renders the not found page.
  // CloudFront serves it for unknown addresses.
  prerender: ({ getStaticPaths }) => [...getStaticPaths(), "/404"],
} satisfies Config;
