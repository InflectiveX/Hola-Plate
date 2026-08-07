import { z } from "zod";

const name = z.string().min(1, "Required").max(50, "Max 50 characters");
const email = z.string().min(1, "Required").email("Enter a valid email");
const password = z.string().min(8, "At least 8 characters");
const restaurant = z.string().min(1, "Required").max(50, "Max 50 characters");

export const signInSchema = z.object({
  email,
  password,
});

export const registerSchema = z.object({
  name,
  email,
  password,
  restaurant: restaurant.optional().or(z.literal("")),
});

export const forgotPasswordSchema = z.object({
  email,
});

export const adminSignInSchema = z.object({
  email,
  password,
  twoFA: z
    .string()
    .length(6, "Enter the 6-digit code")
    .regex(/^\d{6}$/, "Digits only"),
});

export type SignInValues = z.infer<typeof signInSchema>;
export type RegisterValues = z.infer<typeof registerSchema>;
export type ForgotPasswordValues = z.infer<typeof forgotPasswordSchema>;
export type AdminSignInValues = z.infer<typeof adminSignInSchema>;
