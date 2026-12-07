import * as fs from "fs";

export function readDocument(documentName: string): string {
  return fs.readFileSync("/srv/documents/" + documentName, "utf8");
}
