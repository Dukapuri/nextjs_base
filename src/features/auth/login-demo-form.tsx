"use client";

import { z } from "zod";

import { BaseInput } from "@/components/form/base-input";
import { Button } from "@/components/ui/button";
import { useZodForm } from "@/lib/form/use-zod-form";

const loginSchema = z.object({
  username: z.string().min(2, "아이디는 2자 이상 입력하세요."),
  password: z.string().min(6, "비밀번호는 6자 이상 입력하세요.")
});

export function LoginDemoForm() {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting }
  } = useZodForm(loginSchema, {
    username: "admin",
    password: ""
  });

  return (
    <form
      className="demo-form"
      onSubmit={handleSubmit(async () => {
        await new Promise((resolve) => setTimeout(resolve, 500));
      })}
    >
      <BaseInput label="Username" placeholder="admin" error={errors.username} {...register("username")} />
      <BaseInput label="Password" type="password" placeholder="password" error={errors.password} {...register("password")} />
      <Button type="submit" disabled={isSubmitting}>
        {isSubmitting ? "검증 중..." : "폼 패턴 확인"}
      </Button>
    </form>
  );
}
