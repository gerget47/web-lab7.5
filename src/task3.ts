type UserId = string & { readonly brand: unique symbol }

function isUserId(value: unknown): value is UserId {
  return typeof value === 'string'
    && /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(value)
}

function getUserProfile(id: UserId): { id: UserId } {
  return { id }
}

const values: unknown[] = ['550e8400-e29b-41d4-a716-446655440000', 42]

for (const value of values) {
  if (isUserId(value)) {
    console.log(getUserProfile(value))
  } else {
    console.log('Некорректный ID:', value)
  }
}

export {}
