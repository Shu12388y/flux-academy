import { db } from "../../prisma/db.js";

export class AuthRepo {
  private email: string;
  private password: string;
  private role: string;
  constructor(email: string, password: string, role: string) {
    this.email = email;
    this.password = password;
    this.role = role;
  }

  private async createSuperUser() {
    try {
      if (!this.email || !this.password) {
        return {
          statusCode: -1,
          message: "Email and password requird",
        };
      }

      const isSuperUserExists = await db.orm.public.Admin.first({
        email: this.email,
      });
      if (isSuperUserExists?.role === "SUPERADMIN") {
        return {
          statusCode: -1,
          message: "Super Admin already exists",
        };
      }
      await db.orm.public.Admin.create({
        email: this.email,
        password: this.password,
        role: "SUPERADMIN",
      });
      return {
        statusCode: 1,
        message: "Super Admin created",
      };
    } catch (error) {
      throw new Error(String(error));
    }
  }

  public async createNewUser() {
    try {
      if (!this.email || !this.password) {
        return {
          statusCode: -1,
          message: "Email and password are required",
        };
      }

      const createInitSuperAdmin = await this.createSuperUser();
      if (createInitSuperAdmin.statusCode === 1) {
        return {
          statusCode: 1,
          message: "Super Admin created",
        };
      }

      // find is user exists or not
      const isUserExists = await db.orm.public.Admin.first({
        email: this.email,
      });
      if (isUserExists) {
        return {
          statusCode: -1,
          message: "User already exists",
        };
      }

      await db.orm.public.Admin.create({
        email: this.email,
        password: this.password,
        role: this.role,
      });

      return {
        statusCode: 1,
        message: "User created",
      };
    } catch (error) {
      throw new Error(String(error));
    }
  }
}
