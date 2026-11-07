// شروع برنامه: خواندن data.json و راه‌اندازی UI
import { initUI, showError } from './ui.js';
import { initToolbar } from './toolbar.js';

async function init() {
  try {
    const response = await fetch('./data.json');
    const data = await response.json();
    initUI(Array.isArray(data.items) ? data.items : []);
    initToolbar();
  } catch (error) {
    console.error('Error loading data:', error);
    showError();
  }
}

init();
