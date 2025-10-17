import { z } from "zod";

const email = z.email();
const password = z.string().min(6).max(50);

export const LoginSchema = z.object({
  email: email,
  password: password,
});

export const RegisterSchema = z
  .object({
    email: email,
    password: password,
    confirmPassword: password,
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "password not match",
    path: ["confirmPassword"],
  });

export type LoginSchemaType = z.infer<typeof LoginSchema>;
export type RegisterSchemaType = z.infer<typeof RegisterSchema>;

export const createProductSchema = z.object({
  name: z.string().min(3).max(50),
  description: z.string().min(3).max(100),
});

export type createProductSchemaType = z.infer<typeof createProductSchema>;
