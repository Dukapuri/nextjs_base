import { NextResponse } from "next/server";

export function GET() {
  const csv = ["id,name,status", "1,User Admin,active", "2,Audit Log,active", "3,File Archive,draft"].join("\n");

  return new NextResponse(csv, {
    headers: {
      "content-type": "text/csv; charset=utf-8",
      "content-disposition": "attachment; filename=\"resources.csv\""
    }
  });
}
