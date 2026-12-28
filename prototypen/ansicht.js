const bar = document.querySelector('.bar');
const menu = document.querySelector('.menu');

function toggleMenu(open) {
  bar.classList.toggle('open', open);
  menu.setAttribute('aria-expanded', String(open));
  menu.setAttribute('aria-label', open ? 'Menü schließen' : 'Menü öffnen');
}

menu.addEventListener('click', () => toggleMenu(!bar.classList.contains('open')));
document.addEventListener('click', event => {
  if (!menu.contains(event.target)) toggleMenu(false);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && bar.classList.contains('open')) {
    toggleMenu(false);
    menu.focus();
  }
});

const buttons = document.querySelectorAll('.sectors button');
const scenes = document.querySelectorAll('.scene');
buttons.forEach((button, index) => {
  button.addEventListener('click', () => {
    buttons.forEach((item, i) => item.setAttribute('aria-pressed', String(i === index)));
    scenes.forEach((scene, i) => { scene.hidden = i !== index; });
  });
});

const topic = document.querySelector('#topic');
const tips = [
  'Nennen Sie mir gerne Branche, Region und den gewünschten Zeitpunkt der Übergabe.',
  'Eine anonymisierte Kurzbeschreibung mit Branche, Region und Geschäftsmodell genügt.',
  'In welcher Phase befindet sich der Kauf? Welche operative Frage soll die Prüfung klären?',
  'Was steht zur Verhandlung und wann ist Ihr nächster Kundentermin?',
  'Welche Vorlage haben Sie? Bitte nennen Sie die Anzahl der Bauteile, das gewünschte Dateiformat und Ihren Zieltermin.',
  'Welche Frage zur nächsten OEM-Verhandlung beschäftigt Sie?',
  'Schildern Sie mir Ihr Vorhaben in wenigen Sätzen.'
];

function updateMail() {
  const subject = topic.selectedOptions[0].textContent;
  const recipient = topic.value === 'Sonstiges' ? 'info' : 'cfr';
  document.querySelector('#hint').textContent = tips[topic.selectedIndex] +
    ' Bitte senden Sie noch keine vertraulichen Unterlagen.';
  document.querySelector('#mail').href = 'mailto:' + recipient +
    '@fruehling-corporate.de?subject=' + encodeURIComponent(subject);
}

document.querySelectorAll('[data-topic]').forEach(link => {
  link.addEventListener('click', () => {
    topic.value = link.dataset.topic;
    updateMail();
  });
});
topic.addEventListener('change', updateMail);
updateMail();

