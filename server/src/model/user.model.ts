import pool from "../db";
import { TUser } from "../utils/types";

export class UserModel {
  async findByEmail(email: string): Promise<TUser | null> {
    const result = await pool.query("SELECT * FROM users WHERE email = $1", [
      email,
    ]);

    return result.rows[0] || null;
  }

  async create(email: string, password: string): Promise<TUser> {
    const result = await pool.query(
      "INSERT INTO users (email, password) VALUES($1, $2) RETURNING id, email, created_at",
      [email, password]
    );

    return result.rows[0];
  }
}
