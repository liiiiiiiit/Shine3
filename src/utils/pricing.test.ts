import test from 'node:test';
import assert from 'node:assert/strict';
import {
  calculateApartmentEstimate,
  calculateAreaEstimate,
  calculateFurnitureEstimate,
  formatAmd,
  formatAmdRange,
} from './pricing';

test('formatAmd formats AMD amounts with space separators', () => {
  assert.equal(formatAmd(14000), '14 000 ֏');
  assert.equal(formatAmd(1000), '1 000 ֏');
  assert.equal(formatAmd(0), '0 ֏');
  assert.equal(formatAmd(-500), '0 ֏');
});

test('formatAmdRange handles ranges and single values', () => {
  assert.equal(formatAmdRange(800, 1200), '800–1 200 ֏');
  assert.equal(formatAmdRange(10000, 10000), '10 000 ֏');
});

test('calculateApartmentEstimate sums base price and unique maintenance addons', () => {
  assert.equal(calculateApartmentEstimate('maintenance', 1), 14000);
  assert.equal(calculateApartmentEstimate('maintenance', 2, ['oven', 'microwave']), 24500);
  assert.equal(calculateApartmentEstimate('maintenance', 3, ['fridge', 'fridge']), 27500);
  assert.equal(calculateApartmentEstimate('general', 4, ['oven']), 98000);
});

test('calculateAreaEstimate clamps invalid areas and uses exact rates', () => {
  assert.equal(calculateAreaEstimate('maintenance', 100), 31000);
  assert.equal(calculateAreaEstimate('general', 80), 80000);
  assert.equal(calculateAreaEstimate('renovation', 120), 120000);
  assert.equal(calculateAreaEstimate('maintenance', 2), 3100);
});

test('calculateFurnitureEstimate applies standalone minimum order of 10 000 AMD', () => {
  const empty = calculateFurnitureEstimate({});
  assert.equal(empty.itemCount, 0);
  assert.equal(empty.totalMin, 0);
  assert.equal(empty.belowMinimum, false);

  const small = calculateFurnitureEstimate({ chair_seat: 2 });
  assert.equal(small.rawMin, 1600);
  assert.equal(small.rawMax, 2400);
  assert.equal(small.totalMin, 10000);
  assert.equal(small.totalMax, 10000);
  assert.equal(small.belowMinimum, true);

  const large = calculateFurnitureEstimate({ sofa_corner: 1, armchair: 1 });
  assert.equal(large.rawMin, 15500);
  assert.equal(large.rawMax, 20000);
  assert.equal(large.totalMin, 15500);
  assert.equal(large.totalMax, 20000);
  assert.equal(large.belowMinimum, false);
});
