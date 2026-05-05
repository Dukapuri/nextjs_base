"use client";

import { InboxOutlined } from "@ant-design/icons";
import { Form, Upload, type UploadFile } from "antd";
import { Controller, type Control, type FieldPath, type FieldValues } from "react-hook-form";

type RhfUploadProps<T extends FieldValues> = {
  control: Control<T>;
  name: FieldPath<T>;
  label: string;
  maxCount?: number;
};

export function RhfUpload<T extends FieldValues>({ control, name, label, maxCount = 3 }: RhfUploadProps<T>) {
  return (
    <Controller
      control={control}
      name={name}
      render={({ field, fieldState }) => {
        const files = Array.isArray(field.value) ? field.value : [];
        const fileList: UploadFile[] = files.map((file: File, index: number) => ({
          uid: `${file.name}-${index}`,
          name: file.name,
          status: "done"
        }));

        return (
          <Form.Item label={label} validateStatus={fieldState.error ? "error" : undefined} help={fieldState.error?.message}>
            <Upload.Dragger
              multiple
              maxCount={maxCount}
              fileList={fileList}
              beforeUpload={(file) => {
                field.onChange([...files, file]);
                return false;
              }}
              onRemove={(file) => {
                field.onChange(files.filter((item: File) => item.name !== file.name));
              }}
            >
              <p className="ant-upload-drag-icon">
                <InboxOutlined />
              </p>
              <p className="ant-upload-text">파일을 드래그하거나 클릭해서 업로드하세요.</p>
              <p className="ant-upload-hint">실제 전송은 submit 시 multipart helper로 처리합니다.</p>
            </Upload.Dragger>
          </Form.Item>
        );
      }}
    />
  );
}
