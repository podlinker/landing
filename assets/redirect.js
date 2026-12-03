let selected;
try { selected = localStorage.getItem('podlinker-language-choice'); } catch (_) { /* storage is optional */ }
const browser = (navigator.language || '').slice(0, 2).toLowerCase();
const supported = ['ca', 'es', 'en'];
const language = [selected, browser].find(part => supported.includes(part)) || 'ca';
location.replace(`${language}/`);
