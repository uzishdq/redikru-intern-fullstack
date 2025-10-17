import {
  loginSchemaType,
  registerSchemaType,
} from "../utils/schema/auth.schema";
import bcrypt from "bcrypt";
import { UserModel } from "../model/user.model";
import jwt from "jsonwebtoken";

const JWT_SECRET = process.env.JWT_SECRET as string;

export class AuthService {
  private userModel: UserModel;

  constructor() {
    this.userModel = new UserModel();
  }

  async register(value: registerSchemaType) {
    const isUser = await this.userModel.findByEmail(value.email);

    if (isUser) {
      throw new Error("email has registered");
    }

    const hashPassword = await bcrypt.hash(value.password, 10);

    const newUser = await this.userModel.create(value.email, hashPassword);

    if (!newUser) {
      throw new Error("failed register !");
    }

    return newUser;
  }

  async login(value: loginSchemaType) {
    const isUser = await this.userModel.findByEmail(value.email);

    if (!isUser) {
      throw new Error("email not registered");
    }

    const isValid = await bcrypt.compare(value.password, isUser.password);

    if (!isValid) {
      throw new Error("password not match");
    }

    const payload = { id: isUser.id, email: isUser.email };

    const accessToken = jwt.sign(payload, JWT_SECRET, {
      expiresIn: "15m",
    });

    return accessToken;
  }
}
