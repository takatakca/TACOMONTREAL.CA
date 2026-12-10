export function registeredPhotoIds(sold: Iterable<string>, files: ReadonlySet<string>): string[] {
  return [...new Set(sold)].filter(id => files.has(`${id}-1200.webp`) && files.has(`${id}-400.webp`)).sort();
}
