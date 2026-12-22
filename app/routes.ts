import { type RouteConfig, index, route, layout } from "@react-router/dev/routes";

export default [
    index("routes/home.tsx"),

    layout("routes/nannies/layout.tsx", [
        route("nannies", "routes/nannies/nannies.tsx"),
        route("favorites", "routes/nannies/favorites.tsx"),
    ]),
] satisfies RouteConfig;
