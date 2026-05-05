"use client";

import { Form, Input } from "antd";
import { Controller, type Control, type FieldPath, type FieldValues } from "react-hook-form";

type RhfTextareaProps<T extends FieldValues> = {
  control: Control<T>;
  name: FieldPath<T>;
  label: string;
  placeholder?: string;
  rows?: number;
};

export function RhfTextarea<T extends FieldValues>({ control, name, label, placeholder, rows = 4 }: RhfTextareaProps<T>) {
  return (
    <Controller
      control={control}
      name={name}
      render={({ field, fieldState }) => (
        <Form.Item label={label} validateStatus={fieldState.error ? "error" : undefined} help={fieldState.error?.message}>
          <Input.TextArea {...field} value={field.value ?? ""} rows={rows} placeholder={placeholder} />
        </Form.Item>
      )}
    />
  );
}
