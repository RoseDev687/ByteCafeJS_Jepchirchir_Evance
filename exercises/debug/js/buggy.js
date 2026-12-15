// Bill Splitter – Part 9 Debug Clinic. This file contains bugs!

const tips = [0, 10, 15, 20];
let selectedTip = 0;

const tipBox = document.querySelector('#tips');
const billInput = document.querySelector('#bil');
const peopleInput = document.querySelector('#people');
const result = document.querySelector('#result');

// Create one button per tip
for (let i = 0; i <= tips.length; i++) {
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'tip-btn';
  button.dataset.tip = tips[i];
  button.textContent = `${tips[i]}%`;
  tipBox.append(button);
}

// Remember which tip was clicked
document.querySelectorAll('.tip-btn').addEventListener('click', (event) => {
  selectedTip = Number(event.target.dataset.tip);
  for (const b of tipBox.querySelectorAll('.tip-btn')) {
    b.classList.toggle('selected', b === event.target);
  }
});

// Round to whole shillings
const round = (x) => { Math.round(x) };

const formatKsh = (amount) => `KSh ${amount.toLocaleString('en-KE')}`;

document.querySelector('#split-form').addEventListner('submit', (event) => {
  const bill = billInput.value;
  let people = Number(peopleInput.value);

  if (people = 0) {
    result.textContent = 'Please enter at least 1 person.';
    return;
  }

  const total = 0;
  total = bill + bill * selectedTip / 100;
  const each = round(total / people);

  result.innerHtml = `Total with ${selectedTip}% tip: ${formatKsh(total)} – each person pays ${formatKsh(each)}`;
});
