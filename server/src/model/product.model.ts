import pool from "../db";
import {
  createProductSchemaType,
  editProductSchemaType,
  paginationProductSchemaType,
} from "../utils/schema/product.schema";
import { TProduct } from "../utils/types";

export class ProductModel {
  async findById(id: string): Promise<TProduct | null> {
    const result = await pool.query("SELECT * FROM products WHERE id = $1", [
      id,
    ]);

    return result.rows[0] || null;
  }

  async getAll(): Promise<TProduct[]> {
    const result = await pool.query(
      "SELECT * FROM products ORDER BY created_at DESC"
    );

    return result.rows;
  }

  async paginated(value: paginationProductSchemaType): Promise<{
    products: TProduct[];
    total: number;
  }> {
    const offset = (value.page - 1) * value.limit;

    const result = await pool.query(
      "SELECT * FROM products ORDER BY created_at DESC LIMIT $1 OFFSET $2",
      [value.limit, offset]
    );

    const countResult = await pool.query(`SELECT COUNT(*) FROM products`);
    const total = parseInt(countResult.rows[0].count, 10);

    return { products: result.rows, total };
  }

  async create(
    value: createProductSchemaType,
    userId: string
  ): Promise<TProduct> {
    const result = await pool.query(
      "INSERT INTO products (name, description, user_id) VALUES($1, $2, $3) RETURNING id, name, description, user_id, created_at",
      [value.name, value.description, userId]
    );

    return result.rows[0];
  }

  async update(
    id: string,
    value: editProductSchemaType
  ): Promise<TProduct | null> {
    const result = await pool.query(
      "UPDATE products SET name = $1, description = $2, updated_at = now() WHERE id = $3 RETURNING *",
      [value.name, value.description, id]
    );

    return result.rows[0] || null;
  }

  async delete(id: string): Promise<boolean> {
    const result = await pool.query("DELETE FROM products WHERE id = $1", [id]);

    return result.rowCount! > 0;
  }
}
