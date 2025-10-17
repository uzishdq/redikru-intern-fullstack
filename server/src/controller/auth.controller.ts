import { Response, Request } from "express";
import { AuthService } from "../service/auth.service";
import { loginSchema, registerSchema } from "../utils/schema/auth.schema";
import {
  errorResponse,
  successResponse,
} from "../utils/schema/response-helper";

export class AuthController {
  private authService: AuthService;

  constructor() {
    this.authService = new AuthService();
  }

  register = async (req: Request, res: Response) => {
    try {
      const parse = registerSchema.safeParse(req.body);

      if (!parse.success) {
        throw parse.error;
      }

      await this.authService.register(parse.data);

      return successResponse(res, "user registered");
    } catch (error) {
      return errorResponse(res, error);
    }
  };

  login = async (req: Request, res: Response) => {
    try {
      const parse = loginSchema.safeParse(req.body);

      if (!parse.success) {
        throw parse.error;
      }

      const result = await this.authService.login(parse.data);

      return successResponse(res, "login success", result);
    } catch (error) {
      return errorResponse(res, error);
    }
  };

  logout = async (req: Request, res: Response) => {};
}
