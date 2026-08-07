import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  signInSchema,
  registerSchema,
  forgotPasswordSchema,
  type SignInValues,
  type RegisterValues,
  type ForgotPasswordValues,
} from "./authSchemas";

export type AuthTab = "signin" | "register" | "forgot";

/**
 * Molecule-level hook: owns the sign-in / register / forgot-password tab state
 * and a Zod-validated React Hook Form instance per tab, plus a simulated submit.
 * UI components stay declarative and never touch validation directly.
 */
export function useAuthForm(onSuccess: () => void) {
  const [tab, setTab] = useState<AuthTab>("signin");
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);

  const signInForm = useForm<SignInValues>({
    resolver: zodResolver(signInSchema),
    defaultValues: { email: "", password: "" },
  });
  const registerForm = useForm<RegisterValues>({
    resolver: zodResolver(registerSchema),
    defaultValues: { name: "", email: "", password: "", restaurant: "" },
  });
  const forgotForm = useForm<ForgotPasswordValues>({
    resolver: zodResolver(forgotPasswordSchema),
    defaultValues: { email: "" },
  });

  const activeForm = tab === "signin" ? signInForm : tab === "register" ? registerForm : forgotForm;

  const submit = activeForm.handleSubmit(() => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      onSuccess();
    }, 1100);
  });

  return {
    tab,
    setTab,
    showPass,
    setShowPass,
    loading,
    signInForm,
    registerForm,
    forgotForm,
    submit,
  };
}
