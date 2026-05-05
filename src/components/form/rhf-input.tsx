"use client";

import { Form, Input } from "antd";
import { Controller, type Control, type FieldPath, type FieldValues } from "react-hook-form";

type RhfInputProps<T extends FieldValues> = {
  control: Control<T>;
  name: FieldPath<T>;
  label: string;
  placeholder?: string;
  type?: "text" | "password";
};

export function RhfInput<T extends FieldValues>({ control, name, label, placeholder, type = "text" }: RhfInputProps<T>) {
  const Component = type === "password" ? Input.Password : Input;

  return (
    <Controller
      control={control}
      name={name}
      render={({ field, fieldState }) => (
        <Form.Item label={label} validateStatus={fieldState.error ? "error" : undefined} help={fieldState.error?.message}>
          <Component {...field} value={field.value ?? ""} placeholder={placeholder} />
        </Form.Item>
      )}
    />
  );
}
