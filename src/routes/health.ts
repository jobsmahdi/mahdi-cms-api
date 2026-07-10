import { Hono } from "hono";

const health = new Hono();

health.get("/", (c) => {
  return c.json({
    success: true,
    message: "Mahdi CMS API is healthy",
    version: "0.1.0",
    timestamp: new Date().toISOString(),
  });
});

export default health;