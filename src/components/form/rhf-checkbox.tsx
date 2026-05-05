"use client";

import { Checkbox, Form } from "antd";
import { Controller, type Control, type FieldPath, type FieldValues } from "react-hook-form";

type RhfCheckboxProps<T extends FieldValues> = {
  control: Control<T>;
  name: FieldPath<T>;
  label: string;
};

export function RhfCheckbox<T extends FieldValues>({ control, name, label }: RhfCheckboxProps<T>) {
  return (
    <Controller
      control={control}
      name={name}
      render={({ field, fieldState }) => (
        <Form.Item validateStatus={fieldState.error ? "error" : undefined} help={fieldState.error?.message}>
          <Checkbox checked={Boolean(field.value)} onChange={(event) => field.onChange(event.target.checked)}>
            {label}
          </Checkbox>
        </Form.Item>
      )}
    />
  );
}
