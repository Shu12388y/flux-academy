import { Hono } from "hono";

export const blogRouter = new Hono();

blogRouter.get("/blogs");
blogRouter.get("/blog/:id");
blogRouter.post("/blog");
blogRouter.put("/blog/:id");
blogRouter.delete("/blog/:id");