import { ProductModel } from "../model/product.model";
import {
  createProductSchemaType,
  editProductSchemaType,
  paginationProductSchemaType,
  productIdParamSchemaType,
} from "../utils/schema/product.schema";
import { TProduct } from "../utils/types";

export class ProductService {
  private productModel: ProductModel;

  constructor() {
    this.productModel = new ProductModel();
  }

  async getAll(value: paginationProductSchemaType) {
    return this.productModel.paginated(value);
  }

  async getById(value: productIdParamSchemaType): Promise<TProduct> {
    const result = await this.productModel.findById(value.id);

    if (!result) {
      throw new Error("product not found");
    }

    return result;
  }

  async create(
    value: createProductSchemaType,
    userId: string
  ): Promise<TProduct> {
    return this.productModel.create(value, userId);
  }

  async update(
    id: string,
    value: editProductSchemaType,
    userId: string
  ): Promise<TProduct> {
    const isValid = await this.productModel.findById(id);

    if (!isValid) {
      throw new Error("product not found");
    }

    if (isValid.user_id !== userId) {
      throw new Error("not the owner of this product");
    }

    const result = await this.productModel.update(id, value);

    if (!result) {
      throw new Error("failed to update");
    }

    return result;
  }

  async delete(
    value: productIdParamSchemaType,
    userId: string
  ): Promise<boolean> {
    const isValid = await this.productModel.findById(value.id);

    if (!isValid) {
      throw new Error("product not found");
    }

    if (isValid.user_id !== userId) {
      throw new Error("not the owner of this product");
    }

    const result = await this.productModel.delete(value.id);

    if (!result) {
      throw new Error("Failed to delete");
    }

    return result;
  }
}
