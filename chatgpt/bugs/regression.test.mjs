import test from 'node:test'
import assert from 'node:assert/strict'
import { KitRoom } from './room.mjs'

test('loose items add up across nested kits and direct requests', () => {
  const room = new KitRoom({ clamp: 20 })
  room.define('lamp', { clamp: 2 })
  room.define('pair', { lamp: 2 })
  room.define('rig', { clamp: 1, pair: 1, lamp: 1 })
  assert.equal(room.request('A', { clamp: 1, rig: 2 }), 'booked')
  assert.equal(room.available('clamp'), 5)
})

test('failed requests and retries leave all stock available', () => {
  const room = new KitRoom({ chair: 2, table: 0 })
  assert.equal(room.request('A', { chair: 2, table: 1 }), 'waiting')
  assert.equal(room.available('chair'), 2)
  assert.deepEqual(room.fill(), [])
  assert.equal(room.available('chair'), 2)
  room.deliver({ table: 1 })
  assert.deepEqual(room.fill(), ['A'])
  assert.equal(room.available('chair'), 0)
})

test('one fill books adjacent eligible tickets in request order', () => {
  const room = new KitRoom({ chair: 0 })
  for (const ticket of ['Z', 'A', 'B']) room.request(ticket, { chair: 1 })
  room.deliver({ chair: 2 })
  assert.deepEqual(room.fill(), ['Z', 'A'])
  room.deliver({ chair: 1 })
  assert.deepEqual(room.fill(), ['B'])
})

test('cancel restores the recipe used when fill booked the ticket', () => {
  const room = new KitRoom({ mic: 0, stand: 2 })
  room.define('sound', { mic: 1 })
  assert.equal(room.request('A', { sound: 1 }), 'waiting')
  room.define('sound', { stand: 2 })
  assert.deepEqual(room.fill(), ['A'])
  assert.equal(room.available('stand'), 0)
  room.define('sound', { mic: 2 })
  room.cancel('A')
  room.cancel('A')
  assert.equal(room.available('stand'), 2)
  assert.equal(room.available('mic'), 0)
})

test('ticket retries compare products and quantities regardless of key order', () => {
  const room = new KitRoom({ mic: 4, stand: 2 })
  room.request('A', { mic: 2, stand: 1 })
  assert.equal(room.request('A', { stand: 1, mic: 2 }), 'booked')
  assert.equal(room.request('A', { stand: 1 }), 'conflict')
  assert.equal(room.request('A', { stand: 2, mic: 1 }), 'conflict')
  assert.equal(room.available('mic'), 2)
  assert.equal(room.available('stand'), 1)
})

test('an oversized waiting order does not block a smaller one', () => {
  const room = new KitRoom({ chair: 0 })
  room.request('A', { chair: 3 })
  room.request('B', { chair: 1 })
  room.deliver({ chair: 2 })
  assert.deepEqual(room.fill(), ['B'])
  assert.equal(room.status('A'), 'waiting')
  assert.equal(room.available('chair'), 1)
})
