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

test('nested kits add up shared items', () => {
  const room = new KitRoom({ clamp: 10 })
  room.define('bar', { clamp: 2 })
  room.define('rig', { clamp: 3, bar: 1 })
  room.define('set', { rig: 1, bar: 1 })
  room.request('A', { set: 1 })
  assert.equal(room.available('clamp'), 3)
})

test('a waiting order holds nothing', () => {
  const room = new KitRoom({ rope: 2, hook: 0 })
  assert.equal(room.request('A', { rope: 1, hook: 1 }), 'waiting')
  assert.equal(room.available('rope'), 2)
  room.deliver({ hook: 1 })
  room.deliver({ rope: 1 })
  assert.deepEqual(room.fill(), ['A'])
  assert.equal(room.available('rope'), 2)
})

test('one fill visits every waiting order', () => {
  const room = new KitRoom({ lamp: 0 })
  for (const ticket of ['A', 'B', 'C']) room.request(ticket, { lamp: 1 })
  room.deliver({ lamp: 3 })
  assert.deepEqual(room.fill(), ['A', 'B', 'C'])
})

test('cancel returns what was booked, not the new recipe', () => {
  const room = new KitRoom({ mic: 2, cable: 2 })
  room.define('sound', { mic: 1 })
  room.request('A', { sound: 1 })
  room.define('sound', { cable: 2 })
  room.cancel('A')
  assert.equal(room.available('mic'), 2)
  assert.equal(room.available('cable'), 2)
})

test('retry with reordered codes is the same order', () => {
  const room = new KitRoom({ mic: 2, stand: 2 })
  room.request('A', { mic: 1, stand: 1 })
  assert.equal(room.request('A', { stand: 1, mic: 1 }), 'booked')
  assert.equal(room.request('A', { mic: 1 }), 'conflict')
  assert.equal(room.request('A', { mic: 1, stand: 2 }), 'conflict')
  assert.equal(room.available('mic'), 1)
})
