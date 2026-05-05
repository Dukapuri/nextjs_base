"use client";

import { Form, Select, type SelectProps } from "antd";
import { Controller, type Control, type FieldPath, type FieldValues } from "react-hook-form";

type RhfSelectProps<T extends FieldValues> = {
  control: Control<T>;
  name: FieldPath<T>;
  label: string;
  placeholder?: string;
  options: SelectProps["options"];
  mode?: SelectProps["mode"];
};

export function RhfSelect<T extends FieldValues>({ control, name, label, placeholder, options, mode }: RhfSelectProps<T>) {
  return (
    <Controller
      control={control}
      name={name}
      render={({ field, fieldState }) => (
        <Form.Item label={label} validateStatus={fieldState.error ? "error" : undefined} help={fieldState.error?.message}>
          <Select {...field} mode={mode} options={options} placeholder={placeholder} />
        </Form.Item>
      )}
    />
  );
}
