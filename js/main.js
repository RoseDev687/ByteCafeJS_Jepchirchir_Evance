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
let menu = [];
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
  const visible = searchItems(filterByCategory(menu, category), searchText);

  menuBody.replaceChildren(...visible.map(createRow));

  menuStatus.textContent = visible.length
    ? `Showing ${visible.length} of ${menu.length} items`
    : 'No items match your search.';
}

// ---------------------------------------------------------------------
// PART 5 – Events: filter buttons and the search box
// ---------------------------------------------------------------------
document.querySelector('.filters').addEventListener('click', (event) => {
  const button = event.target.closest('[data-category]');
  if (!button) return;
  category = button.dataset.category;
  document.querySelectorAll('.filter').forEach((item) => item.classList.toggle('is-active', item === button));
  renderMenu();
});


document.querySelector('#search').addEventListener('input', (event) => {
  searchText = event.target.value;
  renderMenu();
});



// ---------------------------------------------------------------------
// PART 6 – The order: event delegation + localStorage
// ---------------------------------------------------------------------
const orderList = document.querySelector('#order-list');
const orderEmpty = document.querySelector('#order-empty');

menuBody.addEventListener('click', (event) => {
  const button = event.target.closest('.add-btn');
  if (!button) return;
  const item = menu.find((entry) => String(entry.id) === button.dataset.id);
  if (item) { order = addToOrder(order, item); saveOrder(); renderOrder(); }
});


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

orderList.addEventListener('click', (event) => {
  const button = event.target.closest('.remove-btn');
  if (!button) return;
  order = removeFromOrder(order, Number(button.dataset.id)); saveOrder(); renderOrder();
});
document.querySelector('#clear-order').addEventListener('click', () => { order = []; saveOrder(); renderOrder(); });


function saveOrder() { localStorage.setItem('byteCafeOrder', JSON.stringify(order)); }
function loadOrder() {
  try { return JSON.parse(localStorage.getItem('byteCafeOrder') || '[]'); } catch { return []; }
}



// ---------------------------------------------------------------------
// PART 7 – Form validation with the Constraint Validation API
// ---------------------------------------------------------------------
const form = document.querySelector('#booking-form');
const result = document.querySelector('#booking-result');

form.noValidate = true;


// 7b. messageFor(input): return a message for the first problem, or ''
function messageFor(input) {
  const v = input.validity;
  if (v.valueMissing) return 'Please fill in this field.';
  if (v.typeMismatch) return 'Please enter a valid email address.';
  if (v.tooShort) return `Please enter at least ${input.minLength} characters.`;
  if (v.rangeUnderflow) return `Minimum value is ${input.min}.`;
  if (v.rangeOverflow) return `Maximum value is ${input.max}.`;
  if (v.customError) return input.validationMessage;
  return '';
}

function checkField(input) {
  const message = messageFor(input);
  const error = document.querySelector(`#${input.id}-error`);
  if (error) error.textContent = message;
  input.setAttribute('aria-invalid', String(Boolean(message)));
  return !message;
}


form.querySelectorAll('input, textarea').forEach((input) => input.addEventListener('blur', () => checkField(input)));


document.querySelector('#message').addEventListener('input', (event) => {
  document.querySelector('#message-count').textContent = `${event.target.value.length} / 200 characters`;
});


form.addEventListener('submit', (event) => {
  event.preventDefault();
  const valid = [...form.querySelectorAll('input, textarea')].map(checkField).every(Boolean);
  result.textContent = valid ? 'Thanks! Your booking request is ready.' : 'Please correct the highlighted fields.';
});



// ---------------------------------------------------------------------
// PART 8 – Load the menu with fetch() and async/await
// ---------------------------------------------------------------------
async function loadMenu() {
  try {
    const response = await fetch('./data/menu.json');
    if (!response.ok) throw new Error(`Menu request failed (${response.status})`);
    menu = await response.json();
    menuStatus.textContent = '';
    renderMenu();
  } catch (error) {
    console.error('Could not load menu:', error);
    menuStatus.textContent = 'The menu could not load. Refresh the page or try again later.';
  }
}


// ---------------------------------------------------------------------
// Start the page
// ---------------------------------------------------------------------
loadMenu();
renderOrder();
