import { toFormData } from "@/lib/upload/form-data";

const exampleFormData = toFormData({
  title: "maintenance-report",
  tags: ["onpremise", "upload"],
  metadata: { retentionDays: 30 }
});

export function UploadPatternCard() {
  return (
    <section className="panel upload-panel">
      <p className="eyebrow">Multipart Pattern</p>
      <h2>파일 + JSON 데이터 전송 규칙</h2>
      <p>
        파일은 `FormData`에 그대로 넣고, 중첩 객체는 JSON 문자열로 변환합니다. 서버에서는 `request.formData()`로
        수신한 뒤 JSON 필드를 파싱하는 방식이 가장 예측 가능합니다.
      </p>
      <pre>{`const formData = toFormData({
  title: "maintenance-report",
  files,
  metadata: { retentionDays: 30 }
});

await postMultipartApi("/upload", formData);`}</pre>
      <span className="muted">example fields: {Array.from(exampleFormData.keys()).join(", ")}</span>
    </section>
  );
}
