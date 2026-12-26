function sameCounts(a, b) {
  const codes = Object.keys(a)
  return codes.length === Object.keys(b).length
    && codes.every(code => Object.hasOwn(b, code) && a[code] === b[code])
}

export class KitRoom {
  #stock
  #recipes = new Map()
  #records = new Map()
  #waiting = []

  constructor(stock) {
    this.#stock = new Map(Object.entries(stock))
  }

  define(code, contents) {
    this.#recipes.set(code, contents)
  }

  available(code) {
    return this.#stock.get(code)
  }

  deliver(counts) {
    for (const [code, qty] of Object.entries(counts)) {
      this.#stock.set(code, this.available(code) + qty)
    }
  }

  #parts(products, copies = 1) {
    const parts = new Map()
    for (const [code, qty] of Object.entries(products)) {
      const count = copies * qty
      const recipe = this.#recipes.get(code)
      if (recipe) {
        for (const [item, amount] of this.#parts(recipe, count)) {
          parts.set(item, (parts.get(item) ?? 0) + amount)
        }
      } else {
        parts.set(code, (parts.get(code) ?? 0) + count)
      }
    }
    return parts
  }

  #book(record) {
    const parts = this.#parts(record.order)
    for (const [code, qty] of parts) {
      if (this.available(code) < qty) return false
    }
    for (const [code, qty] of parts) {
      this.#stock.set(code, this.available(code) - qty)
    }
    record.parts = parts
    record.status = 'booked'
    return true
  }

  request(ticket, order) {
    const previous = this.#records.get(ticket)
    if (previous) {
      return sameCounts(previous.order, order)
        ? previous.status : 'conflict'
    }
    const record = { order, status: 'waiting' }
    this.#records.set(ticket, record)
    if (!this.#book(record)) this.#waiting.push(ticket)
    return record.status
  }

  status(ticket) {
    return this.#records.get(ticket).status
  }

  fill() {
    const booked = []
    const waiting = []
    for (const ticket of this.#waiting) {
      const fits = this.#book(this.#records.get(ticket))
      ;(fits ? booked : waiting).push(ticket)
    }
    this.#waiting = waiting
    return booked
  }

  cancel(ticket) {
    const record = this.#records.get(ticket)
    if (record.status === 'booked') {
      this.deliver(Object.fromEntries(record.parts))
    } else if (record.status === 'waiting') {
      this.#waiting.splice(this.#waiting.indexOf(ticket), 1)
    }
    record.status = 'canceled'
    return record.status
  }
}
