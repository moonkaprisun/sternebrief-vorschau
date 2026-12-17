'use strict';

const menu = document.querySelector('.menu');
const navigation = document.querySelector('#navigation');
const sampleLink = navigation.querySelector('.nav-sample');
function setMenu(isOpen) {
  navigation.classList.toggle('open', isOpen);
  menu.setAttribute('aria-expanded', String(isOpen));
  menu.setAttribute('aria-label', isOpen ? 'Menü schließen' : 'Menü öffnen');
  menu.firstElementChild.textContent = isOpen ? '×' : '☰';
  if (sampleLink) {
    document.querySelectorAll('main,footer,.trust-bar').forEach(element => { element.inert = isOpen; });
    if (isOpen) {
      navigation.scrollTop = 0;
      navigation.querySelector('a').focus({preventScroll:true});
    }
  }
}
menu.addEventListener('click', () => setMenu(!navigation.classList.contains('open')));
document.addEventListener('click', event => {
  if (!menu.contains(event.target) && navigation.classList.contains('open') && (!navigation.contains(event.target) || event.target.closest('a,button'))) setMenu(false);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && navigation.classList.contains('open')) {
    setMenu(false);
    menu.focus();
  }
});
matchMedia('(max-width: 900px)').addEventListener('change', () => setMenu(false));

// Das gewählte Format bei laufender Wiedergabe beibehalten, auch beim Drehen des Geräts.
const movie = document.querySelector('#film video');
if (movie) {
  const sources = movie.querySelectorAll('source');
  const handheld = matchMedia(sources[0].media);
  const widePoster = movie.getAttribute('poster');
  const chooseFilm = () => {
    if (movie.currentTime || !movie.paused || movie.ended) return;
    const portrait = handheld.matches;
    movie.poster = portrait ? movie.dataset.portrait : widePoster;
    movie.classList.toggle('portrait', portrait);
    const chosen = sources[portrait ? 0 : 1];
    if ((movie.src || movie.currentSrc) !== chosen.src) movie.src = chosen.src;
  };
  chooseFilm();
  handheld.addEventListener('change', chooseFilm);
}

const samplePaper = document.querySelector('#sample-paper');
const sampleOptions = document.querySelectorAll('[data-sample]');
const original = document.querySelector('.still .paper');
const template = original.cloneNode(true);
const heroWriter = window.Handwriting?.mount(original, document.querySelector('#replay'));
let sampleWriter;
const letters = [
  { moment: document.querySelector('#moment').textContent },
  {
    moment: 'Nach dem Kücheneinbau',
    lines: ['Liebe Frau Kern,', 'wie kocht es sich in Ihrer', 'neuen Küche?', 'Was lief beim Einbau gut, was nicht?', 'Wir freuen uns über Ihre Bewertung.', 'Viele Grüße, Paul & Team']
  },
  {
    moment: 'Nach dem Fotoshooting',
    lines: ['Liebe Lea, lieber Tom,', 'danke, dass ich euren Tag', 'in Bildern festhalten durfte!', 'Wie war der Tag mit mir für euch?', 'Eure Bewertung hilft anderen Paaren.', 'Alles Liebe, Clara']
  }
];
const choice = document.querySelector('#sample-choice');
const codePreview = document.querySelector('#sample-codes');
const replay = document.querySelector('#sample-replay');
const nameTest = document.querySelector('#personalize');
const firstName = document.querySelector('#try-name');
const nameError = document.querySelector('#name-error');
let greeting = '';
function clearNameError() {
  firstName.removeAttribute('aria-invalid');
  nameError.textContent = '';
}
firstName.addEventListener('input', clearNameError);
nameTest.addEventListener('submit', event => {
  event.preventDefault();
  const name = firstName.value.trim().normalize('NFC').replace(/\s+/gu, ' ');
  if (name && !/^[a-zA-ZäöüÄÖÜß]+(?:[ -][a-zA-ZäöüÄÖÜß]+)*$/u.test(name)) {
    nameError.textContent = 'Die Schreibvorschau kennt A–Z, Ä, Ö, Ü, ß, Leerzeichen und Bindestriche. Probiere einen Beispielnamen.';
    firstName.setAttribute('aria-invalid','true');
    firstName.focus();
    return;
  }
  clearNameError();
  greeting = name ? 'Hallo ' + name + ',' : '';
  selectLetter(0);
  firstName.blur();
  requestAnimationFrame(() => samplePaper.scrollIntoView({block:'nearest'}));
});
function showCodes(show) {
  samplePaper.hidden = show;
  codePreview.hidden = !show;
  replay.hidden = show || !sampleWriter;
  choice.setAttribute('aria-expanded', String(show));
  choice.textContent = show ? 'Brief ansehen' : 'QR‑Codes ansehen';
  sampleWriter?.pause(show);
}
choice.addEventListener('click', () => showCodes(codePreview.hidden));

function selectLetter(index) {
  const example = letters[index];
  sampleWriter?.destroy();
  const paper = template.cloneNode(true);
  nameTest.hidden = index !== 0;
  if (index === 0 && greeting) paper.querySelector('.hello').textContent = greeting;
  if (example.lines) {
    const lines = paper.querySelectorAll('.letter span');
    const heart = paper.querySelector('.sign img');
    example.lines.forEach((text, i) => { lines[i].textContent = text; });
    if (index === 2) lines[5].append(' ', heart);
  }
  samplePaper.replaceChildren(paper);
  const transcript = document.querySelector('#transcript');
  const rows = Array.from(paper.querySelectorAll('.letter span'), line => {
    const row = document.createElement('span');
    row.textContent = line.textContent.trim();
    return row;
  });
  transcript.replaceChildren(...rows);
  sampleWriter = window.Handwriting?.mount(paper, replay, row => {
    rows.forEach((element, i) => element.classList.toggle('writing', row === i));
  });
  choice.hidden = index !== 0;
  showCodes(false);
  document.querySelector('#moment').textContent = example.moment;
  sampleOptions.forEach((option, i) => option.setAttribute('aria-pressed', String(i === index)));
}
sampleOptions.forEach(button => button.addEventListener('click', () => selectLetter(Number(button.dataset.sample))));
document.querySelectorAll('[data-open]').forEach(button => {
  button.setAttribute('aria-haspopup','dialog');
  button.addEventListener('click', () => {
    if (button === sampleLink) {
      setMenu(false);
      menu.focus({preventScroll:true});
    }
    const dialog = document.getElementById(button.dataset.open);
    dialog.showModal();
    heroWriter?.pause(true);
    if (dialog.id === 'muster') selectLetter(0);
    dialog.scrollTop = 0;
  });
});
document.querySelectorAll('dialog').forEach(dialog => {
  dialog.addEventListener('close', () => {
    heroWriter?.pause(false);
    if (dialog.id === 'muster') {
      sampleWriter?.destroy();
      sampleWriter = null;
      greeting = '';
      firstName.value = '';
      clearNameError();
      samplePaper.replaceChildren();
      document.querySelector('#transcript').replaceChildren();
    }
  });
  dialog.querySelectorAll('[data-close]').forEach(control => control.addEventListener('click', () => dialog.close()));
  dialog.addEventListener('click', event => {
    const box = dialog.getBoundingClientRect();
    if (event.target === dialog && (event.clientX < box.left || event.clientX > box.right || event.clientY < box.top || event.clientY > box.bottom)) dialog.close();
  });
});

// Zwei A6-Preislisten, netto inklusive DE-Porto. Belege und Rechenweg in README.md.
const batches = document.querySelectorAll('.batch-options input');
const euro = new Intl.NumberFormat('de-DE', {style: 'currency', currency: 'EUR'});
const money = cents => euro.format(cents / 100);
const calcNote = document.querySelector('#calculation');
const pilotCalculation = calcNote.textContent;
function showPrice() {
  const selected = document.querySelector('.batch-options input:checked');
  const count = Number(selected.value);
  const own = Number(selected.dataset.cents);
  const first = Number(selected.dataset.first);
  const second = Number(selected.dataset.second);
  const other = Math.min(first, second);
  const difference = (other - own) * count;
  const amount = count.toLocaleString('de-DE');
  document.querySelector('#order-size').textContent = amount;
  document.querySelector('#our-unit').textContent = money(own);
  document.querySelector('#our-total').textContent = money(own * count);
  document.querySelector('#other-unit').textContent = money(other);
  document.querySelector('#other-total').textContent = money(other * count);
  document.querySelector('#saving').textContent = money(Math.abs(difference));
  document.querySelector('#direction').textContent = difference === 0 ? 'Unterschied' : difference > 0 ? 'weniger' : 'mehr';
  calcNote.textContent = count === 250 ? pilotCalculation :
    'Wir rechnen mit ' + amount + ' Karten im Jahr, alle in einem Auftrag. Anbieter 1 berechnet ' +
    money(first - 65) + ' je Karte und 0,65 € Porto. Das ergibt ' + money(first) +
    '. Bei Anbieter 2 ergeben Karte und Umschlag zusammen ' + money(second - 125) +
    '. Mit 0,30 € für die Einlieferung und 0,95 € Standardporto sind es ' + money(second) + ' je Brief.';
}
batches.forEach(batch => batch.addEventListener('change', showPrice));
window.addEventListener('pageshow', showPrice);
showPrice();
document.querySelector('.rates').disabled = false;

const form = document.querySelector('#contact-form');
const phone = document.querySelector('#phone');
const error = document.querySelector('#phone-error');
const fields = document.querySelector('#fields');
const receipt = document.querySelector('#receipt');
function clearError() {
  phone.removeAttribute('aria-invalid');
  error.textContent = '';
}
phone.addEventListener('input', clearError);
form.addEventListener('submit', event => {
  event.preventDefault();
  const entry = phone.value.trim();
  const normalized = entry.replace(/[\s()/.\-]/g, '').replace(/^00/, '+');
  if (!/^\+?\d{6,15}$/.test(normalized) || !/[1-9]/.test(normalized)) {
    phone.setAttribute('aria-invalid','true');
    error.textContent = entry ? 'Prüfe bitte deine Nummer inklusive Vorwahl.' : 'Bitte gib deine Telefonnummer mit Vorwahl ein.';
    phone.focus();
    return;
  }
  clearError();
  // Local preview only. Never collect contact data or signal an actual submission.
  form.reset();
  fields.hidden = true;
  receipt.hidden = false;
  receipt.focus({preventScroll: true});
});
document.querySelector('#again').addEventListener('click', () => {
  receipt.hidden = true;
  fields.hidden = false;
  phone.focus();
});
window.addEventListener('pagehide', () => form.reset());
