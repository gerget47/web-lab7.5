function applyPipeline<T>(value: T, ...fns: Array<(arg: any) => any>): unknown {
  return fns.reduce<unknown>((result, step) => step(result), value)
}

const result = applyPipeline<number>(
  5,
  (value: number) => value ** 2,
  (value: number) => String(value),
  (text: string) => `Квадрат числа: ${text}`
)

console.log(result)

export {}
