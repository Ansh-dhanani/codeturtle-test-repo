import * as fs from "fs";
import * as path from "path";

const BASE_DIR = path.resolve("/srv/documents");

export function readDocument(documentName: string): string {
  const resolved = path.resolve(BASE_DIR, documentName);
  if (resolved !== BASE_DIR && !resolved.startsWith(BASE_DIR + path.sep)) {
    throw new Error("Document path is outside the allowed directory");
  }
  return fs.readFileSync(resolved, "utf8");
}
