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
