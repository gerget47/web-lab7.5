type FormatValue =
  | { kind: 'number'; value: number }
  | { kind: 'string'; value: string }
  | { kind: 'date'; value: Date }

function formatInput(value: number): string
function formatInput(value: string): string
function formatInput(value: Date): string
function formatInput(value: number | string | Date): string {
  let input: FormatValue

  if (typeof value === 'number') {
    input = { kind: 'number', value }
  } else if (typeof value === 'string') {
    input = { kind: 'string', value }
  } else {
    input = { kind: 'date', value }
  }

  return formatValue(input)
}

function formatValue(input: FormatValue): string {
  switch (input.kind) {
    case 'number':
      return input.value.toFixed(2)
    case 'string':
      return input.value.trim().toUpperCase()
    case 'date':
      return input.value.toISOString().slice(0, 10)
    default: {
      const unhandled: never = input
      throw new Error(`Неизвестный тип: ${unhandled}`)
    }
  }
}

console.log(formatInput(12.345))
console.log(formatInput(' typescript '))
console.log(formatInput(new Date('2026-12-06T00:00:00Z')))

export {}
