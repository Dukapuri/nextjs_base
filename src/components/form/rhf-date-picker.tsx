"use client";

import { DatePicker, Form } from "antd";
import { Controller, type Control, type FieldPath, type FieldValues } from "react-hook-form";

type RhfDatePickerProps<T extends FieldValues> = {
  control: Control<T>;
  name: FieldPath<T>;
  label: string;
  placeholder?: string;
};

export function RhfDatePicker<T extends FieldValues>({ control, name, label, placeholder }: RhfDatePickerProps<T>) {
  return (
    <Controller
      control={control}
      name={name}
      render={({ field, fieldState }) => (
        <Form.Item label={label} validateStatus={fieldState.error ? "error" : undefined} help={fieldState.error?.message}>
          <DatePicker {...field} style={{ width: "100%" }} placeholder={placeholder} />
        </Form.Item>
      )}
    />
  );
}
