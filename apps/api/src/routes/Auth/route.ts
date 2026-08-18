import { Hono } from "hono";

export const AuthRouter = new Hono();

// Manage Auth
AuthRouter.post("/signin");
AuthRouter.post("/signup");
AuthRouter.post("/resetpassword");

// Manage Admin Users
// AuthRouter.post("/users");
// AuthRouter.get("/users");
// AuthRouter.post("/user/:id");
// AuthRouter.put("/user/:id");
// AuthRouter.delete("/user/:id");