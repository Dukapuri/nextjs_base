type FormDataValue = string | number | boolean | Blob | File | null | undefined;
type FormDataInput = Record<string, FormDataValue | FormDataValue[] | Record<string, unknown>>;

export function toFormData(input: FormDataInput) {
  const formData = new FormData();

  Object.entries(input).forEach(([key, value]) => {
    appendValue(formData, key, value);
  });

  return formData;
}

function appendValue(formData: FormData, key: string, value: FormDataInput[string]) {
  if (value === null || value === undefined) {
    return;
  }

  if (Array.isArray(value)) {
    value.forEach((item) => appendValue(formData, key, item));
    return;
  }

  if (value instanceof Blob) {
    formData.append(key, value);
    return;
  }

  if (typeof value === "object") {
    formData.append(key, JSON.stringify(value));
    return;
  }

  formData.append(key, String(value));
}
