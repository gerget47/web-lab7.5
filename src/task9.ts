type DeepReadonly<T> = T extends object
  ? { readonly [Key in keyof T]: DeepReadonly<T[Key]> }
  : T

function deepFreeze<T>(obj: T): DeepReadonly<T> {
  const seen = new WeakSet<object>()

  function freeze(value: unknown): void {
    if (typeof value !== 'object' || value === null || seen.has(value)) return

    seen.add(value)
    for (const key of Reflect.ownKeys(value)) {
      const property = Object.getOwnPropertyDescriptor(value, key)
      if (property && 'value' in property) freeze(property.value)
    }
    Object.freeze(value)
  }

  freeze(obj)
  return obj as DeepReadonly<T>
}

const settings = deepFreeze({
  profile: { name: 'Игорь' },
  tags: ['ts', 'node']
})

console.log(settings)
console.log('Вложенный объект и массив заморожены:', Object.isFrozen(settings.profile), Object.isFrozen(settings.tags))
// settings.tags.push('vue') // TypeScript запретит изменение

export {}
