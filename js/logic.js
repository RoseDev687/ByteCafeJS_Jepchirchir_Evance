// =====================================================================
// logic.js – PART 2: pure functions for The Byte Café
// "Pure" means: the result depends only on the arguments, and the
// function changes nothing outside itself (no DOM, no global variables).
// Open exercises/tests.html (with Live Server) to test your functions.
// Replace each "TODO" line with your code. Do not rename the functions.
// =====================================================================

// 2a. Format a price in shillings: 1250 -> "KSh 1,250"
//     Hint: a template literal and (1250).toLocaleString('en-KE') gives "1,250"
export function formatPrice(amount) {
  return `KSh ${amount.toLocaleString('en-KE')}`;
}

// 2b. Greeting for an hour of the day (0–23)
//     0–11 "Good morning", 12–16 "Good afternoon", 17–23 "Good evening"
export function greeting(hour) {
  if (hour < 12) return 'Good morning';
  if (hour < 17) return 'Good afternoon';
  return 'Good evening';
}

// 2c. Is the café open? Open Monday–Saturday (day 1–6), 7:00 to 20:59.
//     day uses the same numbers as Date.getDay(): 0 = Sunday … 6 = Saturday
//     Return true or false (one return statement with && is enough).
export function isOpen(day, hour) {
  return day >= 1 && day <= 6 && hour >= 7 && hour < 21;
}

// 2d. Keep only the items of one category; 'all' keeps everything
//     Hint: items.filter(...)
export function filterByCategory(items, category) {
  return category === 'all' ? items : items.filter((item) => item.category === category);
}

// 2e. Search name and description, ignoring upper/lower case and spaces around the text
//     Hint: trim(), toLowerCase(), includes()
export function searchItems(items, text) {
  const query = text.trim().toLowerCase();
  return query ? items.filter((item) => `${item.name} ${item.description}`.toLowerCase().includes(query)) : items;
}

// 2f. Total of an order. An order is an array of { id, name, price, qty }
//     Hint: order.reduce((sum, line) => ..., 0)
export function orderTotal(order) {
  return order.reduce((sum, line) => sum + line.price * line.qty, 0);
}

// 2g. Number of items in an order (sum of the quantities)
export function countItems(order) {
  return order.reduce((sum, line) => sum + line.qty, 0);
}

// 2h. Add one menu item to an order and return a NEW array.
//     If the item is already in the order, increase its qty instead.
//     Do NOT change the array you were given (no push, no line.qty++).
//     Hint: find(), map() with { ...line, qty: line.qty + 1 }, and [...order, newLine]
export function addToOrder(order, item) {
  const found = order.some((line) => line.id === item.id);
  return found ? order.map((line) => line.id === item.id ? { ...line, qty: line.qty + 1 } : line) : [...order, { ...item, qty: 1 }];
}

// 2i. Remove a whole line from an order (by id) and return a NEW array
export function removeFromOrder(order, id) {
  return order.filter((line) => line.id !== id);
}
