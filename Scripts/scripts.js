const root = document.documentElement;
const themeSelect = document.querySelector('.select');
const customRow = document.getElementById('customThemeRow');
const customOption = document.getElementById('customThemeOption');
const rgbInputs = ['customThemeRgb1', 'customThemeRgb2', 'customThemeRgb3'].map(id => document.getElementById(id));

let lastTheme = themeSelect.selectedOptions[0] || document.getElementById('originalThemeOption');

function applyTheme(color) {
  root.style.setProperty('--bg-color', color);
}

themeSelect.addEventListener('change', () => {
  const chosen = themeSelect.selectedOptions[0];
  if (chosen.id === 'customThemeOption') return;
  lastTheme = chosen;
  if (chosen.dataset.valid !== undefined && chosen.value) applyTheme(chosen.value);
});

function closeOnOutsideClick(e) {
  if (e.target.closest('.customTheme')) return;
  closeCustomRow();
  lastTheme.selected = true;
}

function closeCustomRow() {
  document.removeEventListener('mousedown', closeOnOutsideClick);
  customRow.hidden = true;
}

function customTheme() {
  customRow.hidden = false;
  rgbInputs[0].focus();
  customOption.selected = true;
  document.addEventListener('mousedown', closeOnOutsideClick);
}

function setCustomTheme() {
  const [r, g, b] = rgbInputs.map(i => Math.min(255, Number(i.value) || 0));
  applyTheme(`rgb(${r}, ${g}, ${b})`);
  lastTheme = customOption;    // clicking away later keeps the custom colour selected
  closeCustomRow();
}

document.addEventListener('paste', (event) => {
  if (!event.target.closest || !event.target.closest('.customTheme')) return;
  const numbers = (event.clipboardData || window.clipboardData).getData('text').match(/\d+/g);
  if (numbers && numbers.length >= 3) {
    event.preventDefault();
    rgbInputs.forEach((input, i) => input.value = Math.min(255, Number(numbers[i])));
    rgbInputs[2].focus();
  }
});

document.querySelectorAll('input[type="number"]').forEach(input => {
  input.addEventListener('input', () => {
    input.value = input.value.replace(/\D/g, '');
    if (Number(input.value) > 255) input.value = 255;
  });
});