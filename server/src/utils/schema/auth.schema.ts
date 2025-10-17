import { z } from "zod";

const email = z.email();
const password = z.string().min(6).max(50);

export const loginSchema = z.object({
  email: email,
  password: password,
});

export const registerSchema = z
  .object({
    email: email,
    password: password,
    confirmPassword: password,
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "password not match",
    path: ["confirmPassword"],
  });

export type registerSchemaType = z.infer<typeof registerSchema>;
export type loginSchemaType = z.infer<typeof loginSchema>;
