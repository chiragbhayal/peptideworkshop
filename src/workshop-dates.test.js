import test from 'node:test';
import assert from 'node:assert/strict';
import { calculateOffer, availableBatches, batchEnd } from './workshop-dates.js';
import { WORKSHOP } from './data.js';

const now = Date.parse('2026-12-11T10:00:00+05:30');
const availability = (batches) => ({ workshops: { peptide: { batches } } });

test('new admin dates replace local dates in the offer and picker', () => {
  const data = availability([{ date: '2027-04-18', seats_taken: 3, seats_left: 22 }, { date: '2027-03-21', seats_taken: 1, seats_left: 24 }]);
  const offer = calculateOffer(WORKSHOP, data, now);
  assert.equal(offer.batch.date, '2027-03-21');
  assert.deepEqual(offer.upcoming.map((batch) => batch.date), ['2027-03-21', '2027-04-18']);
  assert.equal(offer.seatsLeft, 24);
  assert.equal(offer.price, 499);
});

test('empty schedules close bookings without returning removed or past dates', () => {
  const offer = calculateOffer(WORKSHOP, availability([]), now);
  assert.equal(offer.noBatches, true);
  assert.equal(offer.soldOut, true);
  assert.equal(offer.batch.date, '');
  assert.deepEqual(offer.upcoming, []);
  assert.deepEqual(availableBatches(availability([{ date: '2026-01-01' }]), 'peptide', WORKSHOP.batches, now), []);
});

test('combo date selection uses the remote schedule even when it has no dates', () => {
  const data = { workshops: { cupping: { batches: [{ date: '2027-03-14' }] }, strength: { batches: [] } } };
  assert.deepEqual(availableBatches(data, 'cupping', ['2027-01-10'], now).map((batch) => batch.date), ['2027-03-14']);
  assert.deepEqual(availableBatches(data, 'strength', ['2027-01-24'], now), []);
});

test('sold-out batches are skipped and early bird uses the IST cutoff', () => {
  const data = availability([{ date: '2027-01-17', seats_left: 0 }, { date: '2027-02-21', seats_left: 25 }]);
  assert.equal(calculateOffer(WORKSHOP, data, now).batch.date, '2027-02-21');
  const cutoff = batchEnd('2027-02-21') - WORKSHOP.earlyBirdDays * 864e5;
  assert.equal(calculateOffer(WORKSHOP, data, cutoff).price, 499);
  assert.equal(calculateOffer(WORKSHOP, data, cutoff + 1).price, 999);
});
