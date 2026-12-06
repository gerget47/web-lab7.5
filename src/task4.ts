function addTag(tags: readonly string[], tag: string): string[] {
  return [...tags, tag]
}

function removeTag(tags: readonly string[], tag: string): string[] {
  return tags.filter(item => item !== tag)
}

function mergeTags(first: readonly string[], second: readonly string[]): string[] {
  return [...new Set([...first, ...second])]
}

const tags: readonly string[] = ['vue', 'css']

console.log(addTag(tags, 'ts'))
console.log(removeTag(tags, 'css'))
console.log(mergeTags(tags, ['vue', 'node']))
console.log('Исходные теги:', tags)

export {}
