import { index, type RouteConfig, route } from "@react-router/dev/routes";

export default [
  index("routes/home.tsx"),
  route("office-supplies", "routes/office-supplies.tsx"),
  route("*", "routes/not-found.tsx"),
] satisfies RouteConfig;
