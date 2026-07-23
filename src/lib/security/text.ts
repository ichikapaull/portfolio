const markupPattern = /<[^>]*>|(?:https?:\/\/|www\.)\S+/iu;
const controlPattern = /[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/u;

export function normalizePlainText(value: string) {
  return value
    .normalize("NFKC")
    .replace(/\r\n?/g, "\n")
    .replace(/[ \t]+\n/g, "\n")
    .trim();
}

export function isSafeCommentText(value: string) {
  return !markupPattern.test(value) && !controlPattern.test(value);
}

export function escapeEmailText(value: string) {
  return value.replace(/[<>]/g, (character) => (character === "<" ? "‹" : "›"));
}
