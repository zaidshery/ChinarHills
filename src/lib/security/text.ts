const bidiControlCharacters = /[\u061c\u200e\u200f\u202a-\u202e\u2066-\u2069]/g;
const singleLineControls = /[\u0000-\u001f\u007f-\u009f]/g;
const multiLineControls = /[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f-\u009f]/g;

export function normalizePlainText(value: string, multiline = false) {
  const normalized = value.normalize("NFKC").replace(bidiControlCharacters, "");

  if (!multiline) {
    return normalized.replace(singleLineControls, " ").replace(/\s+/g, " ").trim();
  }

  return normalized
    .replace(/\r\n?/g, "\n")
    .replace(multiLineControls, "")
    .replace(/[\t ]+\n/g, "\n")
    .trim();
}
