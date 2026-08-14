import type { Context } from "hono";
import { AuthRepo } from "../../repo/Auth/repo.js";

export class AuthController {
  /**
   * signup
   */
  public async signup(c: Context) {
    try {
        const data = await c.req.parseBody();
        const {email,password,role} = await data;
        
    } catch (error) {
      console.log(error);
      c.status(500);
      c.json({ message: "Something went wrong" });
    }
  }

  /**
   * signin
   */
  public async signin() {}
}
