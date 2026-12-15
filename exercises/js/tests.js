// =====================================================================
// tests.js – automatic checks for js/logic.js (PART 2)
// You do not need to change this file. Open exercises/tests.html
// with Live Server: every red line is a function that is not finished yet.
// =====================================================================
import * as logic from '../../js/logic.js';

const results = [];

// A tiny test helper: runs fn and records whether it passed
function test(name, fn) {
  try {
    fn();
    results.push({ name, ok: true });
  } catch (error) {
    results.push({ name, ok: false, message: error.message });
  }
}

// Compare two values; arrays and objects are compared by their JSON text
function expectEqual(actual, expected) {
  const a = JSON.stringify(actual);
  const e = JSON.stringify(expected);
  if (a !== e) {
    throw new Error(`expected ${e} but got ${a}`);
  }
}

const sample = [
  { id: 1, name: 'Espresso', description: 'A short, strong shot of pure coffee', category: 'drinks', size: 'Single', price: 120 },
  { id: 4, name: 'Masala Chai', description: 'Spiced tea brewed with milk', category: 'drinks', size: 'Regular', price: 150 },
  { id: 7, name: 'Full-Stack Sandwich', description: 'Grilled chicken, fresh salad and our secret sauce', category: 'food', size: '–', price: 450 },
  { id: 10, name: 'Samosa (2 pcs)', description: 'Crispy pastry with spiced beef or vegetables', category: 'snacks', size: '–', price: 100 },
];

// ---------------- 2a formatPrice
test('2a formatPrice(120) is "KSh 120"', () => expectEqual(logic.formatPrice(120), 'KSh 120'));
test('2a formatPrice(1250) is "KSh 1,250"', () => expectEqual(logic.formatPrice(1250), 'KSh 1,250'));

// ---------------- 2b greeting
test('2b greeting(8) is "Good morning"', () => expectEqual(logic.greeting(8), 'Good morning'));
test('2b greeting(12) is "Good afternoon" (boundary)', () => expectEqual(logic.greeting(12), 'Good afternoon'));
test('2b greeting(17) is "Good evening" (boundary)', () => expectEqual(logic.greeting(17), 'Good evening'));
test('2b greeting(0) is "Good morning" (midnight)', () => expectEqual(logic.greeting(0), 'Good morning'));

// ---------------- 2c isOpen
test('2c isOpen(1, 7) – Monday 7:00 is open', () => expectEqual(logic.isOpen(1, 7), true));
test('2c isOpen(6, 20) – Saturday 20:00 is open', () => expectEqual(logic.isOpen(6, 20), true));
test('2c isOpen(3, 21) – Wednesday 21:00 is closed', () => expectEqual(logic.isOpen(3, 21), false));
test('2c isOpen(0, 10) – Sunday is closed', () => expectEqual(logic.isOpen(0, 10), false));

// ---------------- 2d filterByCategory
test('2d filterByCategory(…, "drinks") gives 2 items', () =>
  expectEqual(logic.filterByCategory(sample, 'drinks').map((i) => i.id), [1, 4]));
test('2d filterByCategory(…, "all") gives every item', () =>
  expectEqual(logic.filterByCategory(sample, 'all').length, 4));
test('2d filterByCategory(…, "pizza") gives an empty array', () =>
  expectEqual(logic.filterByCategory(sample, 'pizza'), []));

// ---------------- 2e searchItems
test('2e searchItems finds "chai" in the name', () =>
  expectEqual(logic.searchItems(sample, 'chai').map((i) => i.id), [4]));
test('2e searchItems ignores upper case and spaces ("  SPICED ")', () =>
  expectEqual(logic.searchItems(sample, '  SPICED ').map((i) => i.id), [4, 10]));
test('2e searchItems with "" gives every item', () =>
  expectEqual(logic.searchItems(sample, '').length, 4));

// ---------------- 2f / 2g orderTotal and countItems
const order = [
  { id: 1, name: 'Espresso', price: 120, qty: 2 },
  { id: 10, name: 'Samosa (2 pcs)', price: 100, qty: 3 },
];
test('2f orderTotal of 2 × 120 + 3 × 100 is 540', () => expectEqual(logic.orderTotal(order), 540));
test('2f orderTotal([]) is 0', () => expectEqual(logic.orderTotal([]), 0));
test('2g countItems is 5', () => expectEqual(logic.countItems(order), 5));

// ---------------- 2h addToOrder
test('2h addToOrder adds a new line with qty 1', () =>
  expectEqual(logic.addToOrder([], sample[1]), [{ id: 4, name: 'Masala Chai', price: 150, qty: 1 }]));
test('2h addToOrder increases qty of an existing line', () =>
  expectEqual(logic.addToOrder(order, sample[0])[0].qty, 3));
test('2h addToOrder does NOT change the original array', () => {
  const before = JSON.stringify(order);
  const changed = logic.addToOrder(order, sample[0]);
  const added = logic.addToOrder(order, sample[2]);
  expectEqual([changed.length, added.length], [2, 3]);
  expectEqual(JSON.stringify(order), before);
});

// ---------------- 2i removeFromOrder
test('2i removeFromOrder removes the line with that id', () =>
  expectEqual(logic.removeFromOrder(order, 1).map((l) => l.id), [10]));
test('2i removeFromOrder does NOT change the original array', () => {
  const result = logic.removeFromOrder(order, 1);
  expectEqual([result.length, order.length], [1, 2]);
});

// ---------------- show the results on the page
const list = document.querySelector('#results');
for (const r of results) {
  const li = document.createElement('li');
  li.className = r.ok ? 'pass' : 'fail';
  li.textContent = `${r.ok ? '✔' : '✘'} ${r.name}${r.ok ? '' : ` – ${r.message}`}`;
  list.append(li);
}
const passed = results.filter((r) => r.ok).length;
document.querySelector('#summary').textContent = `${passed} of ${results.length} tests pass`;
document.querySelector('#summary').className = passed === results.length ? 'pass' : 'fail';
console.table(results);
