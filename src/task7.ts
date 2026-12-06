function chunkArray<T>(items: readonly T[], chunkSize: number): T[][] {
  if (!Number.isSafeInteger(chunkSize) || chunkSize <= 0) {
    throw new RangeError('Размер части должен быть положительным целым числом')
  }

  const chunks: T[][] = []

  for (let index = 0; index < items.length; index += chunkSize) {
    chunks.push(items.slice(index, index + chunkSize))
  }

  return chunks
}

console.log(chunkArray([1, 2, 3, 4, 5], 2))
console.log(chunkArray(['a', 'b', 'c'], 2))

export {}
