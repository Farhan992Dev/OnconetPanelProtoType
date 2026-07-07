import { type RouteConfig, route, index, layout } from "@react-router/dev/routes";

export default [
  route("login", "./routes/login.tsx"),
  route("forgot-password", "./routes/forgot-password.tsx"),

  layout("./components/admin-layout/admin-layout.tsx", [
    index("./routes/dashboard.tsx"),
    route("articles", "./routes/articles.tsx"),
    route("messages", "./routes/messages.tsx"),
    route("seo", "./routes/seo.tsx"),
    route("users", "./routes/users.tsx"),
    route("access-levels", "./routes/access-levels.tsx"),
  ]),
] satisfies RouteConfig;
