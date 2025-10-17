import { Request, Response } from "express";
import { ProductService } from "../service/product.service";
import {
  errorResponse,
  successResponse,
} from "../utils/schema/response-helper";
import {
  createProductSchema,
  editProductSchema,
  paginationProductSchema,
  productIdParamSchema,
} from "../utils/schema/product.schema";

export class ProductController {
  private productService: ProductService;

  constructor() {
    this.productService = new ProductService();
  }

  getAll = async (req: Request, res: Response) => {
    try {
      const parse = paginationProductSchema.safeParse(req.query);

      if (!parse.success) {
        throw parse.error;
      }

      const result = await this.productService.getAll(parse.data);

      return successResponse(res, "products fetched", result);
    } catch (err) {
      return errorResponse(res, err);
    }
  };

  getById = async (req: Request, res: Response) => {
    try {
      const parse = productIdParamSchema.safeParse(req.params);

      if (!parse.success) {
        throw parse.error;
      }

      const product = await this.productService.getById(parse.data);

      return successResponse(res, "product fetched", product);
    } catch (err) {
      return errorResponse(res, err);
    }
  };

  create = async (req: Request, res: Response) => {
    try {
      const parse = createProductSchema.safeParse(req.body);

      if (!parse.success) {
        throw parse.error;
      }

      const userId = req.user?.id;

      console.log(userId);

      if (!userId) {
        throw new Error("unauthorized");
      }

      const result = await this.productService.create(parse.data, userId);

      return successResponse(res, "product created successfully", result, 201);
    } catch (error) {
      return errorResponse(res, error);
    }
  };

  update = async (req: Request, res: Response) => {
    try {
      const parseBody = editProductSchema.safeParse(req.body);
      const parsedParams = productIdParamSchema.safeParse(req.params);

      if (!parsedParams.success) {
        throw parsedParams.error;
      }

      if (!parseBody.success) {
        throw parseBody.error;
      }

      const userId = req.user?.id;

      if (!userId) {
        throw new Error("unauthorized");
      }

      const result = await this.productService.update(
        parsedParams.data.id,
        parseBody.data,
        userId
      );

      return successResponse(res, "product updated successfully", result, 201);
    } catch (error) {
      return errorResponse(res, error);
    }
  };

  delete = async (req: Request, res: Response) => {
    try {
      const parse = productIdParamSchema.safeParse(req.params);

      if (!parse.success) {
        throw parse.error;
      }

      const userId = req.user?.id;

      if (!userId) {
        throw new Error("unauthorized");
      }

      await this.productService.delete(parse.data, userId);

      return successResponse(res, "product deleted successfully");
    } catch (error) {
      return errorResponse(res, error);
    }
  };
}
