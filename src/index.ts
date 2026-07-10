import { Hono } from "hono";
import health from "./routes/health";

const app = new Hono();

app.get("/", (c) => {
  return c.json({
    name: "Mahdi CMS API",
    version: "0.1.0",
    status: "running",
  });
});

app.route("/health", health);

export default app;