// =====================================================================
// main.js – The Byte Café
// Team: Rose and Evance
//
// Loaded with <script type="module">, so it runs after the HTML is parsed.
// Work through the PARTS in order. Write a short comment above each
// piece of code you add, saying WHY it is there.
// =====================================================================
import {
  formatPrice, greeting, isOpen, filterByCategory, searchItems,
  orderTotal, countItems, addToOrder, removeFromOrder,
} from './logic.js';
import { menu as menuData } from './menu-data.js';   // PART 8: delete this line

console.log('main.js is running');                    // PART 0: check the console

// ---------------------------------------------------------------------
// PART 3 – DOM basics: select elements and change their content
// ---------------------------------------------------------------------
const now = new Date();

// 3a. Put the current year into <span id="year"> in the footer


// 3b. Put greeting(hour) + "!" into <p id="greeting"> (hour = now.getHours())


// 3c. Use isOpen(day, hour) to fill <p id="open-status">:
//     "Open now" + class is-open, or "Closed – see you soon" + class is-closed



// ---------------------------------------------------------------------
// Application state: the data the page is drawn from
// ---------------------------------------------------------------------
let menu = menuData;           // PART 8: change to  let menu = [];
let category = 'all';          // the active filter button
let searchText = '';           // what is typed in the search box
let order = [];                // PART 6: change to  let order = loadOrder();

// ---------------------------------------------------------------------
// PART 4 – Render the menu: create one table row per item
// ---------------------------------------------------------------------
const menuBody = document.querySelector('#menu-body');
const menuStatus = document.querySelector('#menu-status');

// 4a. Return a <tr> with five <td>s: name, description, size, price, Add button
function createRow(item) {
  const tr = document.createElement('tr');

  const name = document.createElement('td');
  name.textContent = item.name;

  const description = document.createElement('td');
  description.textContent = item.description;

  const size = document.createElement('td');
  size.textContent = item.size;

  const price = document.createElement('td');
  price.className = 'num';
  price.textContent = formatPrice(item.price);

  const action = document.createElement('td');
  const addButton = document.createElement('button');
  addButton.type = 'button';
  addButton.className = 'add-btn';
  addButton.dataset.id = item.id;
  addButton.textContent = 'Add';
  action.append(addButton);

  tr.append(name, description, size, price, action);
  return tr;
}

// 4b. Empty the table body, then add one row per visible item
function renderMenu() {
  const visible = menu;        // PART 5: filter by category and search text

  menuBody.replaceChildren(...visible.map(createRow));

  menuStatus.textContent = visible.length
    ? `Showing ${visible.length} of ${menu.length} items`
    : 'No items match your search.';
}

// ---------------------------------------------------------------------
// PART 5 – Events: filter buttons and the search box
// ---------------------------------------------------------------------
// 5a. Filter buttons (one listener on .filters)


// 5b. Search box ("input" event)



// ---------------------------------------------------------------------
// PART 6 – The order: event delegation + localStorage
// ---------------------------------------------------------------------
const orderList = document.querySelector('#order-list');
const orderEmpty = document.querySelector('#order-empty');

// 6a. ONE click listener on menuBody for every Add button


// 6b. Draw the order (given – read it carefully, you will be asked about it)
function renderOrder() {
  orderList.innerHTML = '';
  for (const line of order) {
    const li = document.createElement('li');
    li.innerHTML = `
      <span class="item-name"></span>
      <span class="qty">× ${line.qty}</span>
      <span class="line-price">${formatPrice(line.price * line.qty)}</span>
      <button type="button" class="remove-btn" data-id="${line.id}" aria-label="Remove">×</button>`;
    li.querySelector('.item-name').textContent = line.name;   // text, never HTML
    orderList.append(li);
  }

  orderEmpty.hidden = order.length > 0;
  document.querySelector('#order-total').textContent = formatPrice(orderTotal(order));
  document.querySelector('#order-count').textContent = countItems(order);
}

// 6c. Remove buttons (delegation on orderList) and the "Clear order" button


// 6d. saveOrder() and loadOrder() with localStorage



// ---------------------------------------------------------------------
// PART 7 – Form validation with the Constraint Validation API
// ---------------------------------------------------------------------
const form = document.querySelector('#booking-form');
const result = document.querySelector('#booking-result');

// 7a. Turn off the browser's own bubbles: we show our own messages


// 7b. messageFor(input): return a message for the first problem, or ''
function messageFor(input) {
  const v = input.validity;
  if (v.valueMissing) return 'Please fill in this field.';
  // TODO 7b: typeMismatch, tooShort, rangeUnderflow / rangeOverflow, customError
  return '';
}

// 7c. checkField(input): show the message under the field; return true if valid


// 7d. Check each input when the user leaves it ("blur")


// 7e. Character counter for the message box


// 7f. On submit: stop the page reloading, check every field, show the result



// ---------------------------------------------------------------------
// PART 8 – Load the menu with fetch() and async/await
// ---------------------------------------------------------------------
// 8a. async function loadMenu() { … }


// ---------------------------------------------------------------------
// Start the page
// ---------------------------------------------------------------------
renderMenu();                  // PART 8: replace with loadMenu();
renderOrder();
