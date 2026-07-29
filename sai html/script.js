console.log('script.js loaded ✓');

document.addEventListener('DOMContentLoaded', () => {

  function $(id) {
    return document.getElementById(id);
  }

  function isValidEmail(value) {
    const pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return pattern.test(value.trim());
  }

  function setFieldState(inputEl, msgEl, state, message) {
    inputEl.classList.remove('valid', 'invalid');
    msgEl.classList.remove('ok');

    if (state === 'valid') {
      inputEl.classList.add('valid');
      msgEl.classList.add('ok');
      msgEl.textContent = message || '';
    } else if (state === 'invalid') {
      inputEl.classList.add('invalid');
      msgEl.textContent = message || '';
    } else {
      msgEl.textContent = '';
    }
  }

  function savePreference(key, value) {
    try {
      localStorage.setItem(key, value);
    } catch (err) {
      console.warn('Could not save preference:', key, err);
    }
  }

  function loadPreference(key) {
    try {
      return localStorage.getItem(key);
    } catch (err) {
      return null;
    }
  }

  const modeToggle = $('modeToggle');
  const modeLabel = $('modeLabel');
  const modeDot = $('modeDot');

  function applyMode(isDay) {
    document.body.classList.toggle('day', isDay);
    modeLabel.textContent = isDay ? 'DAY MODE' : 'NIGHT MODE';
    modeToggle.setAttribute('aria-pressed', String(isDay));
    modeDot.style.background = isDay ? '#b8860b' : '#f2c14e';
  }

  const savedMode = loadPreference('signalLabMode');
  applyMode(savedMode === 'day');

  modeToggle.addEventListener('click', () => {
    const isDayNow = !document.body.classList.contains('day');
    applyMode(isDayNow);
    savePreference('signalLabMode', isDayNow ? 'day' : 'night');
  });

  const counterValueEl = $('counterValue');
  const counterCaptionEl = $('counterCaption');
  let counterValue = 0;

  function renderCounter() {
    counterValueEl.textContent = counterValue;
    let caption = 'steady';
    if (counterValue > 0) caption = 'rising';
    if (counterValue < 0) caption = 'falling';
    if (counterValue === 0) caption = 'steady';
    counterCaptionEl.textContent = caption;
  }

  $('incBtn').addEventListener('click', () => {
    counterValue += 1;
    renderCounter();
  });

  $('decBtn').addEventListener('click', () => {
    counterValue -= 1;
    renderCounter();
  });

  $('resetBtn').addEventListener('click', () => {
    counterValue = 0;
    renderCounter();
  });

  const slides = [
    { glyph: '△', title: 'Fragment No. 1', desc: 'A quiet triangle, holding its shape.' },
    { glyph: '◐', title: 'Fragment No. 2', desc: 'Half-lit, waiting on the other half.' },
    { glyph: '◇', title: 'Fragment No. 3', desc: 'Balanced on a single corner.' },
    { glyph: '◍', title: 'Fragment No. 4', desc: 'A dot inside a ring, watching back.' }
  ];

  let currentSlide = 0;
  const thumbRow = $('thumbRow');

  function renderSlide(index) {
    const slide = slides[index];
    $('slideGlyph').textContent = slide.glyph;
    $('slideTitle').textContent = slide.title;
    $('slideDesc').textContent = slide.desc;

    Array.from(thumbRow.children).forEach((thumb, i) => {
      thumb.classList.toggle('active', i === index);
    });
  }

  function goToSlide(index) {
    currentSlide = (index + slides.length) % slides.length;
    renderSlide(currentSlide);
  }

  slides.forEach((slide, i) => {
    const btn = document.createElement('button');
    btn.className = 'thumb';
    btn.textContent = slide.glyph;
    btn.setAttribute('aria-label', slide.title);
    btn.addEventListener('click', () => goToSlide(i));
    thumbRow.appendChild(btn);
  });

  $('prevSlide').addEventListener('click', () => goToSlide(currentSlide - 1));
  $('nextSlide').addEventListener('click', () => goToSlide(currentSlide + 1));

  goToSlide(0);

  const notes = [
    { title: 'Why plain JavaScript?', body: 'No framework, no build step — every feature here is one script.js file and the DOM APIs the browser already ships.' },
    { title: 'What is actually reused?', body: '$(), setFieldState(), savePreference()/loadPreference(), and goToSlide() are each called from more than one place instead of copy-pasted.' },
    { title: 'What is saved locally?', body: 'Only the day/night preference is written to localStorage, under the key "signalLabMode".' }
  ];

  const accordionEl = $('accordion');

  notes.forEach((note, i) => {
    const item = document.createElement('div');
    item.className = 'accordion-item';

    const trigger = document.createElement('button');
    trigger.className = 'accordion-trigger';
    trigger.innerHTML = `<span>${note.title}</span><span class="plus">+</span>`;

    const panel = document.createElement('div');
    panel.className = 'accordion-panel';
    panel.innerHTML = `<p>${note.body}</p>`;

    trigger.addEventListener('click', () => {
      const isOpen = item.classList.contains('open');

      accordionEl.querySelectorAll('.accordion-item.open').forEach((openItem) => {
        openItem.classList.remove('open');
        openItem.querySelector('.accordion-panel').style.maxHeight = null;
      });

      if (!isOpen) {
        item.classList.add('open');
        panel.style.maxHeight = panel.scrollHeight + 'px';
      }
    });

    item.appendChild(trigger);
    item.appendChild(panel);
    accordionEl.appendChild(item);
  });

  const form = $('contactForm');
  const nameInput = $('name');
  const emailInput = $('email');
  const messageInput = $('message');
  const charCount = $('charCount');
  const formBanner = $('formBanner');

  const MIN_MESSAGE_LENGTH = 10;

  function validateName(showEmpty) {
    const value = nameInput.value.trim();
    if (value.length === 0) {
      if (showEmpty) setFieldState(nameInput, $('nameMsg'), 'invalid', 'Name is required');
      else setFieldState(nameInput, $('nameMsg'), 'neutral');
      return false;
    }
    if (value.length < 2) {
      setFieldState(nameInput, $('nameMsg'), 'invalid', 'Name looks too short');
      return false;
    }
    setFieldState(nameInput, $('nameMsg'), 'valid', 'Looks good');
    return true;
  }

  function validateEmail(showEmpty) {
    const value = emailInput.value.trim();
    if (value.length === 0) {
      if (showEmpty) setFieldState(emailInput, $('emailMsg'), 'invalid', 'Email is required');
      else setFieldState(emailInput, $('emailMsg'), 'neutral');
      return false;
    }
    if (!isValidEmail(value)) {
      setFieldState(emailInput, $('emailMsg'), 'invalid', 'Please enter a valid email address');
      return false;
    }
    setFieldState(emailInput, $('emailMsg'), 'valid', 'Looks good');
    return true;
  }

  function validateMessage(showEmpty) {
    const value = messageInput.value.trim();
    charCount.textContent = `${value.length} / ${MIN_MESSAGE_LENGTH} minimum`;

    if (value.length === 0) {
      if (showEmpty) setFieldState(messageInput, $('messageMsg'), 'invalid', 'Message is required');
      else setFieldState(messageInput, $('messageMsg'), 'neutral');
      return false;
    }
    if (value.length < MIN_MESSAGE_LENGTH) {
      setFieldState(messageInput, $('messageMsg'), 'invalid', `Message must be at least ${MIN_MESSAGE_LENGTH} characters`);
      return false;
    }
    setFieldState(messageInput, $('messageMsg'), 'valid', 'Looks good');
    return true;
  }

  nameInput.addEventListener('input', () => validateName(false));
  emailInput.addEventListener('input', () => validateEmail(false));
  messageInput.addEventListener('input', () => validateMessage(false));

  nameInput.addEventListener('blur', () => validateName(true));
  emailInput.addEventListener('blur', () => validateEmail(true));
  messageInput.addEventListener('blur', () => validateMessage(true));

  function showBanner(message, type) {
    formBanner.textContent = message;
    formBanner.classList.remove('success', 'error');
    formBanner.classList.add(type);
  }

  form.addEventListener('submit', (event) => {
    event.preventDefault();

    const nameOk = validateName(true);
    const emailOk = validateEmail(true);
    const messageOk = validateMessage(true);

    if (!nameOk || !emailOk || !messageOk) {
      showBanner('Please fix the highlighted fields before sending.', 'error');
      return;
    }

    showBanner(`Thanks, ${nameInput.value.trim()} — your message is ready to send.`, 'success');
    form.reset();
    charCount.textContent = `0 / ${MIN_MESSAGE_LENGTH} minimum`;

    [nameInput, emailInput, messageInput].forEach((el) => el.classList.remove('valid', 'invalid'));
    [$('nameMsg'), $('emailMsg'), $('messageMsg')].forEach((el) => {
      el.textContent = '';
      el.classList.remove('ok');
    });
  });

});