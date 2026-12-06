interface Repository<T> {
  create(item: T): T
  findById(id: string): T | undefined
  update(id: string, changes: Partial<T>): T | undefined
  delete(id: string): boolean
}

interface MemoryRepository<T extends { id: string }> extends Repository<T> {}

class InMemoryRepository<T extends { id: string }> implements MemoryRepository<T> {
  private readonly items = new Map<string, T>()

  create(item: T): T {
    if (this.items.has(item.id)) throw new Error('Запись с таким ID уже есть')
    this.items.set(item.id, item)
    return item
  }

  findById(id: string): T | undefined {
    return this.items.get(id)
  }

  update(id: string, changes: Partial<T>): T | undefined {
    const item = this.findById(id)
    if (!item) return undefined

    const updated = { ...item, ...changes, id: item.id }
    this.items.set(id, updated)
    return updated
  }

  delete(id: string): boolean {
    return this.items.delete(id)
  }
}

type Book = { id: string; title: string; pages: number }

const books: MemoryRepository<Book> = new InMemoryRepository<Book>()
books.create({ id: '1', title: 'Капитанская дочка', pages: 160 })
console.log(books.findById('1'))
console.log(books.update('1', { pages: 176 }))
console.log('Удалено:', books.delete('1'))

export {}
