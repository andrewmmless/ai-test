import test from 'node:test'
import assert from 'node:assert/strict'
import { KitRoom } from './room.mjs'

test('book and return a set', () => {
  const room = new KitRoom({ mic: 8, stand: 5 })
  room.define('duo', { mic: 2, stand: 1 })
  assert.equal(room.request('A', { duo: 3 }), 'booked')
  assert.equal(room.available('mic'), 2)
  assert.equal(room.available('stand'), 2)
  assert.equal(room.cancel('A'), 'canceled')
  assert.equal(room.cancel('A'), 'canceled')
  assert.equal(room.available('mic'), 8)
  assert.equal(room.available('stand'), 5)
})

test('delivery and pickup', () => {
  const room = new KitRoom({ chair: 1 })
  assert.equal(room.request('B', { chair: 4 }), 'waiting')
  room.deliver({ chair: 3 })
  assert.equal(room.status('B'), 'waiting')
  assert.deepEqual(room.fill(), ['B'])
  assert.equal(room.status('B'), 'booked')
  assert.equal(room.available('chair'), 0)
  assert.deepEqual(room.fill(), [])
})

test('ticket history', () => {
  const room = new KitRoom({ fan: 0 })
  room.request('C', { fan: 2 })
  assert.equal(room.request('C', { fan: 1 }), 'conflict')
  room.cancel('C')
  assert.equal(room.request('C', { fan: 2 }), 'canceled')
  room.deliver({ fan: 2 })
  assert.deepEqual(room.fill(), [])
})

test('a loose item reached through several kits adds up', () => {
  const room = new KitRoom({ clamp: 20, lamp: 5 })
  room.define('light', { lamp: 1, clamp: 2 })
  room.define('package', { clamp: 3, light: 2 })
  assert.equal(room.request('A', { clamp: 1, package: 1, light: 1 }), 'booked')
  assert.equal(room.available('clamp'), 10)
  assert.equal(room.available('lamp'), 2)
  room.cancel('A')
  assert.equal(room.available('clamp'), 20)
  assert.equal(room.available('lamp'), 5)
})

test('a waiting order holds nothing', () => {
  const room = new KitRoom({ sword: 5, mask: 1 })
  assert.equal(room.request('A', { sword: 2, mask: 3 }), 'waiting')
  assert.equal(room.available('sword'), 5)
  assert.deepEqual(room.fill(), [])
  assert.equal(room.available('sword'), 5)
  assert.equal(room.available('mask'), 1)
})

test('one fill visits every waiting order in request order', () => {
  const room = new KitRoom({ chair: 0 })
  for (const [ticket, chair] of [['A', 1], ['B', 1], ['C', 9], ['D', 1], ['E', 1]]) {
    room.request(ticket, { chair })
  }
  room.deliver({ chair: 4 })
  assert.deepEqual(room.fill(), ['A', 'B', 'D', 'E'])
  assert.equal(room.status('C'), 'waiting')
  room.deliver({ chair: 9 })
  assert.deepEqual(room.fill(), ['C'])
})

test('cancel releases what was booked, not the current recipe', () => {
  const room = new KitRoom({ mic: 5, cable: 5 })
  room.define('sound', { mic: 2 })
  room.request('A', { sound: 1 })
  room.request('B', { sound: 2 })
  room.define('sound', { mic: 1, cable: 1 })
  room.cancel('A')
  assert.equal(room.available('mic'), 5)
  assert.equal(room.available('cable'), 5)
  // Waiting orders use the recipe current when they are booked.
  assert.deepEqual(room.fill(), ['B'])
  assert.equal(room.available('mic'), 3)
  assert.equal(room.available('cable'), 3)
  room.define('sound', { cable: 4 })
  room.cancel('B')
  assert.equal(room.available('mic'), 5)
  assert.equal(room.available('cable'), 5)
})

test('a retry matches whatever order its products are listed in', () => {
  const room = new KitRoom({ fan: 5, rope: 5 })
  assert.equal(room.request('A', { fan: 1, rope: 2 }), 'booked')
  assert.equal(room.request('A', { rope: 2, fan: 1 }), 'booked')
  assert.equal(room.available('fan'), 4)
  assert.equal(room.request('A', { rope: 1, fan: 2 }), 'conflict')
  assert.equal(room.request('A', { fan: 1 }), 'conflict')
  assert.equal(room.request('A', { fan: 1, rope: 2, mask: 1 }), 'conflict')
})
