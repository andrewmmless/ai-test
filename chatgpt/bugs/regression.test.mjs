import test from 'node:test'
import assert from 'node:assert/strict'
import { KitRoom } from './room.mjs'

test('shared parts add across nested kits and loose items', () => {
  const room = new KitRoom({ clamp: 10 })
  room.define('lamp', { clamp: 2 })
  room.define('rig', { lamp: 2 })
  room.request('A', { clamp: 1, lamp: 1, rig: 2 })
  assert.equal(room.available('clamp'), 10)
  assert.equal(room.status('A'), 'waiting')
  room.deliver({ clamp: 1 })
  assert.deepEqual(room.fill(), ['A'])
  assert.equal(room.available('clamp'), 0)
})

test('a shortage leaves earlier items free on request and fill', () => {
  const room = new KitRoom({ hat: 2, wig: 0 })
  assert.equal(room.request('A', { hat: 1, wig: 1 }), 'waiting')
  assert.equal(room.available('hat'), 2)
  assert.deepEqual(room.fill(), [])
  assert.equal(room.available('hat'), 2)
})

test('fill books consecutive eligible tickets in order', () => {
  const room = new KitRoom({ chair: 0 })
  room.request('B', { chair: 1 })
  room.request('A', { chair: 1 })
  room.deliver({ chair: 2 })
  assert.deepEqual(room.fill(), ['B', 'A'])
})

test('cancel restores the recipe used at fill', () => {
  const room = new KitRoom({ mic: 0, stand: 2 })
  room.define('kit', { mic: 1 })
  room.request('A', { kit: 1 })
  room.define('kit', { stand: 2 })
  assert.deepEqual(room.fill(), ['A'])
  assert.equal(room.available('stand'), 0)
  room.define('kit', { mic: 1 })
  room.cancel('A')
  assert.equal(room.available('stand'), 2)
  assert.equal(room.available('mic'), 0)
})

test('reordered quantities identify the same ticket', () => {
  const room = new KitRoom({ mic: 2, stand: 4 })
  room.request('A', { mic: 1, stand: 2 })
  assert.equal(room.request('A', { stand: 2, mic: 1 }), 'booked')
  assert.equal(room.available('mic'), 1)
})
