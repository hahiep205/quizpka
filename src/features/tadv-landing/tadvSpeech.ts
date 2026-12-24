/** Bỏ tên người nói ở đầu dòng ("Girl: …", "Mia: …") để giọng đọc không đọc cả tên. */
export function stripSpeakerNames(text: string): string {
  return text.replace(/^[A-Z][a-z]+:\s*/gm, "")
}
