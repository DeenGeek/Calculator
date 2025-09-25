const display = document.getElementById('display');
const buttons = document.querySelector('.buttons');

buttons.addEventListener('click', (e) => {
  const btn = e.target;
  if (btn.tagName !== 'BUTTON') return;

  const value = btn.dataset.value;
  const action = btn.dataset.action;

  if (action === 'clear') {
    display.value = '';
    return;
  }
  if (action === 'back') {
    display.value = display.value.slice(0, -1);
    return;
  }
  if (action === 'equal') {
    calculate();
    return;
  }
  // normal buttons append their data-value
  if (value !== undefined) display.value += value;
});

function calculate() {
  let expr = display.value;
  // replace any display-only symbols (just in case)
  expr = expr.replace(/×/g, '*').replace(/÷/g, '/');

  // basic safety: allow only digits, operators, parentheses, dot and spaces
  if (/[^0-9+\-*/().\s]/.test(expr)) {
    display.value = 'Error';
    return;
  }

  try {
    // evaluate safely-ish
    const result = Function('"use strict"; return (' + expr + ')')();
    display.value = (result === undefined) ? '' : String(result);
  } catch (err) {
    display.value = 'Error';
  }
}

// keyboard support: numbers, operators, Enter, Backspace, Escape
window.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') { calculate(); e.preventDefault(); return; }
  if (e.key === 'Backspace') { display.value = display.value.slice(0, -1); e.preventDefault(); return; }
  if (e.key === 'Escape') { display.value = ''; return; }

  // allow keys 0-9, operators and parentheses and dot
  if (/^[0-9+\-*/().]$/.test(e.key)) {
    display.value += e.key;
  }
});
