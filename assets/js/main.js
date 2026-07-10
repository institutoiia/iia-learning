/* ==========================================================================
   IIA Learning — main.js
   JavaScript Vanilla (sin frameworks, sin build). Se carga con <script defer>
   al final de cada página e inicializa todos los componentes interactivos:
   menú móvil, dropdown de idiomas, acordeón de FAQ, animaciones al hacer
   scroll, botón flotante de WhatsApp, motor de test/quiz reutilizable y el
   envío del formulario de Netlify Forms en la página de evaluación gratuita.
   ========================================================================== */

(function () {
  'use strict';

  /* ========================================================================
   * CONFIGURACIÓN DE WHATSAPP — EDITAR AQUÍ
   * ------------------------------------------------------------------------
   * Reemplaza WHATSAPP_NUMBER por el número OFICIAL de WhatsApp de
   * IIA Learning en formato internacional, SIN signos "+", espacios,
   * guiones ni paréntesis.
   * Ejemplo Colombia:  '573001234567'
   * Ejemplo México:    '525512345678'
   * Ejemplo Perú:      '51987654321'
   * Este es el ÚNICO lugar del proyecto donde debes actualizar el número:
   * el botón flotante de WhatsApp de todas las páginas lo toma de aquí.
   * ==================================================================== */
  var WHATSAPP_NUMBER = '10000000000';
  var WHATSAPP_MESSAGE = 'Hola IIA Learning, quiero más información sobre sus cursos de idiomas.';

  /* ====================================================================
   * Enlaces de WhatsApp (botón flotante + enlace del footer, entre otros)
   * Cualquier <a class="js-whatsapp-link"> del sitio recibe el mismo
   * número configurado arriba, en un único punto de mantenimiento.
   * ==================================================================== */
  function initWhatsAppLinks() {
    var links = document.querySelectorAll('.js-whatsapp-link');
    if (!links.length) return;
    var text = encodeURIComponent(WHATSAPP_MESSAGE);
    var href = 'https://wa.me/' + WHATSAPP_NUMBER + '?text=' + text;
    links.forEach(function (link) {
      link.setAttribute('href', href);
    });
  }

  /* ====================================================================
   * Encabezado: sombra dinámica al hacer scroll
   * ==================================================================== */
  function initHeaderScrollState() {
    var header = document.getElementById('site-header');
    if (!header) return;

    function update() {
      if (window.scrollY > 8) {
        header.classList.add('shadow-md');
      } else {
        header.classList.remove('shadow-md');
      }
    }

    update();
    window.addEventListener('scroll', update, { passive: true });
  }

  /* ====================================================================
   * Menú móvil (hamburguesa)
   * ==================================================================== */
  function initMobileMenu() {
    var button = document.getElementById('mobile-menu-button');
    var menu = document.getElementById('mobile-menu');
    var iconOpen = document.getElementById('icon-menu-open');
    var iconClose = document.getElementById('icon-menu-close');
    if (!button || !menu) return;

    function closeMenu() {
      menu.classList.add('hidden');
      button.setAttribute('aria-expanded', 'false');
      if (iconOpen) iconOpen.classList.remove('hidden');
      if (iconClose) iconClose.classList.add('hidden');
    }

    function openMenu() {
      menu.classList.remove('hidden');
      button.setAttribute('aria-expanded', 'true');
      if (iconOpen) iconOpen.classList.add('hidden');
      if (iconClose) iconClose.classList.remove('hidden');
    }

    button.addEventListener('click', function () {
      var isOpen = button.getAttribute('aria-expanded') === 'true';
      if (isOpen) {
        closeMenu();
      } else {
        openMenu();
      }
    });

    menu.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', closeMenu);
    });

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') closeMenu();
    });

    window.addEventListener('resize', function () {
      if (window.innerWidth >= 768) closeMenu();
    });
  }

  /* ====================================================================
   * Dropdown genérico (usado por "Idiomas" en el header)
   * ==================================================================== */
  function initDropdowns() {
    var dropdowns = Array.prototype.slice.call(document.querySelectorAll('[data-dropdown]'));
    if (!dropdowns.length) return;

    var closers = [];

    dropdowns.forEach(function (dropdown) {
      var trigger = dropdown.querySelector('[data-dropdown-trigger]');
      var panel = dropdown.querySelector('[data-dropdown-panel]');
      if (!trigger || !panel) return;

      function close() {
        panel.classList.add('hidden');
        trigger.setAttribute('aria-expanded', 'false');
      }

      function open() {
        closers.forEach(function (fn) { fn(); });
        panel.classList.remove('hidden');
        trigger.setAttribute('aria-expanded', 'true');
      }

      trigger.addEventListener('click', function (event) {
        event.stopPropagation();
        var isOpen = trigger.getAttribute('aria-expanded') === 'true';
        if (isOpen) {
          close();
        } else {
          open();
        }
      });

      panel.querySelectorAll('a').forEach(function (link) {
        link.addEventListener('click', close);
      });

      closers.push(close);
    });

    document.addEventListener('click', function (event) {
      dropdowns.forEach(function (dropdown, index) {
        if (!dropdown.contains(event.target)) closers[index] && closers[index]();
      });
    });

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') closers.forEach(function (fn) { fn(); });
    });
  }

  /* ====================================================================
   * Acordeón de Preguntas Frecuentes
   * ==================================================================== */
  function initFAQAccordions() {
    var questions = document.querySelectorAll('.faq-question');

    questions.forEach(function (button) {
      button.addEventListener('click', function () {
        var expanded = button.getAttribute('aria-expanded') === 'true';
        var wrapperId = button.getAttribute('aria-controls');
        var wrapper = wrapperId ? document.getElementById(wrapperId) : null;

        button.setAttribute('aria-expanded', String(!expanded));

        if (wrapper) {
          wrapper.classList.toggle('is-open', !expanded);
          wrapper.setAttribute('aria-hidden', String(expanded));
        }
      });
    });
  }

  /* ====================================================================
   * Animación "reveal" al hacer scroll
   * ==================================================================== */
  function initScrollReveal() {
    var items = document.querySelectorAll('.reveal');
    if (!items.length) return;

    if (!('IntersectionObserver' in window)) {
      items.forEach(function (el) { el.classList.add('is-visible'); });
      return;
    }

    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: '0px 0px -40px 0px' }
    );

    items.forEach(function (el) { observer.observe(el); });
  }

  /* ====================================================================
   * Año actual en el footer
   * ==================================================================== */
  function initFooterYear() {
    var el = document.getElementById('current-year');
    if (el) el.textContent = String(new Date().getFullYear());
  }

  /* ====================================================================
   * Preselección del idioma de interés en el formulario mediante
   * parámetro de URL, por ejemplo /evaluacion-gratuita/?idioma=ingles
   * ==================================================================== */
  function prefillLanguageFromQuery() {
    var select = document.getElementById('idioma-interes');
    if (!select) return;

    var params = new URLSearchParams(window.location.search);
    var idioma = params.get('idioma');
    if (!idioma) return;

    var match = Array.prototype.filter.call(select.options, function (opt) {
      return opt.value === idioma;
    })[0];

    if (match) select.value = match.value;
  }

  /* ====================================================================
   * Envío del formulario de Netlify Forms vía fetch (AJAX)
   * Página: /evaluacion-gratuita/
   * ==================================================================== */
  function initNetlifyForm() {
    var form = document.getElementById('form-evaluacion');
    if (!form) return;

    var errorBox = document.getElementById('form-error');
    var successBox = document.getElementById('form-success');
    var successHeading = document.getElementById('form-success-heading');
    var submitButton = document.getElementById('form-submit-button');
    var originalButtonText = submitButton ? submitButton.textContent : '';

    function encodeFormData(data) {
      return Object.keys(data)
        .map(function (key) {
          return encodeURIComponent(key) + '=' + encodeURIComponent(data[key]);
        })
        .join('&');
    }

    function showError(message) {
      if (!errorBox) return;
      errorBox.textContent = message;
      errorBox.classList.remove('hidden');
    }

    function hideError() {
      if (!errorBox) return;
      errorBox.classList.add('hidden');
      errorBox.textContent = '';
    }

    form.addEventListener('submit', function (event) {
      event.preventDefault();
      hideError();

      if (!form.checkValidity()) {
        form.reportValidity();
        showError('Por favor completa todos los campos obligatorios antes de continuar.');
        return;
      }

      var formData = new FormData(form);
      var payload = {};
      formData.forEach(function (value, key) {
        payload[key] = value;
      });

      if (submitButton) {
        submitButton.disabled = true;
        submitButton.textContent = 'Enviando...';
      }

      fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: encodeFormData(payload)
      })
        .then(function (response) {
          if (!response.ok) throw new Error('Respuesta de red no válida');
          form.reset();
          form.hidden = true;
          if (successBox) {
            successBox.hidden = false;
            successBox.classList.remove('hidden');
          }
          if (successHeading) successHeading.focus();
        })
        .catch(function () {
          showError(
            'No pudimos enviar tu formulario. Verifica tu conexión a internet e inténtalo nuevamente, o escríbenos directamente por WhatsApp.'
          );
        })
        .finally(function () {
          if (submitButton) {
            submitButton.disabled = false;
            submitButton.textContent = originalButtonText;
          }
        });
    });
  }

  /* ====================================================================
   * Motor de Test / Quiz reutilizable
   * ------------------------------------------------------------------
   * Cada página de idioma llama a IIALearning.initQuiz({...}) con sus
   * propias preguntas. No requiere backend: todo el cálculo del
   * resultado ocurre en el navegador.
   *
   * config = {
   *   containerId: 'quiz-ingles',
   *   languageLabel: 'inglés',
   *   ctaUrl: '/evaluacion-gratuita/?idioma=ingles',
   *   questions: [{ question, options: [...4], correctIndex }],
   *   results: [{ max, title, message }]  // ordenados o no, se ordenan solos
   * }
   * ==================================================================== */
  function initQuiz(config) {
    var container = document.getElementById(config.containerId);
    if (!container) return;

    var questions = config.questions || [];
    var results = (config.results || []).slice().sort(function (a, b) {
      return a.max - b.max;
    });

    var currentIndex = 0;
    var score = 0;
    var selectedOption = null;

    function getResultFor(finalScore) {
      for (var i = 0; i < results.length; i++) {
        if (finalScore <= results[i].max) return results[i];
      }
      return results[results.length - 1];
    }

    function renderIntro() {
      currentIndex = 0;
      score = 0;

      container.innerHTML =
        '<div class="rounded-3xl bg-white p-8 sm:p-10 shadow-xl ring-1 ring-slate-900/5 text-center">' +
        '<span class="inline-flex items-center justify-center rounded-full bg-primary/10 px-4 py-1 text-sm font-semibold text-primary mb-4">Test gratuito · ' +
        questions.length +
        ' preguntas</span>' +
        '<h3 class="font-heading text-2xl sm:text-3xl font-bold text-primary mb-3">¿Cuál es tu nivel de ' +
        config.languageLabel +
        '?</h3>' +
        '<p class="text-slate-600 mb-8 max-w-xl mx-auto">Responde unas preguntas rápidas y descubre tu nivel aproximado en menos de 2 minutos. Al final te recomendaremos el punto de partida ideal.</p>' +
        '<button type="button" data-quiz-start class="inline-flex items-center justify-center gap-2 rounded-full bg-primary px-8 py-4 font-heading font-semibold text-white shadow-lg shadow-primary/30 transition hover:-translate-y-0.5 hover:bg-primary-light hover:shadow-xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary">' +
        'Comenzar test' +
        '</button>' +
        '</div>';

      var startButton = container.querySelector('[data-quiz-start]');
      if (startButton) {
        startButton.addEventListener('click', function () {
          renderQuestion();
        });
      }
    }

    function renderQuestion() {
      selectedOption = null;
      var q = questions[currentIndex];
      var progress = Math.round((currentIndex / questions.length) * 100);

      var optionsHtml = q.options
        .map(function (option, index) {
          return (
            '<button type="button" data-option-index="' +
            index +
            '" class="quiz-option w-full text-left flex items-center rounded-2xl border-2 border-slate-200 bg-white px-5 py-4 font-medium text-slate-700 hover:border-primary/50 hover:bg-primary/5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary">' +
            '<span class="mr-3 inline-flex h-7 w-7 flex-none items-center justify-center rounded-full border-2 border-current text-sm font-bold">' +
            String.fromCharCode(65 + index) +
            '</span><span>' +
            option +
            '</span></button>'
          );
        })
        .join('');

      container.innerHTML =
        '<div class="rounded-3xl bg-white p-8 sm:p-10 shadow-xl ring-1 ring-slate-900/5">' +
        '<div class="mb-6">' +
        '<div class="mb-2 flex items-center justify-between text-sm font-semibold text-slate-500">' +
        '<span>Pregunta ' +
        (currentIndex + 1) +
        ' de ' +
        questions.length +
        '</span><span>' +
        progress +
        '%</span>' +
        '</div>' +
        '<div class="h-2 w-full overflow-hidden rounded-full bg-slate-100">' +
        '<div class="quiz-progress-bar h-full rounded-full bg-accent" style="width:' +
        progress +
        '%"></div>' +
        '</div>' +
        '</div>' +
        '<h3 class="font-heading text-xl sm:text-2xl font-bold text-primary mb-6">' +
        q.question +
        '</h3>' +
        '<div class="space-y-3" data-quiz-options>' +
        optionsHtml +
        '</div>' +
        '<div class="mt-8 flex justify-end">' +
        '<button type="button" data-quiz-next disabled class="inline-flex items-center justify-center gap-2 rounded-full bg-primary px-8 py-3.5 font-heading font-semibold text-white shadow-lg shadow-primary/20 transition hover:-translate-y-0.5 hover:bg-primary-light disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:translate-y-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary">' +
        (currentIndex === questions.length - 1 ? 'Ver resultado' : 'Siguiente') +
        '</button>' +
        '</div>' +
        '</div>';

      var optionButtons = Array.prototype.slice.call(container.querySelectorAll('[data-option-index]'));
      var nextButton = container.querySelector('[data-quiz-next]');

      optionButtons.forEach(function (btn) {
        btn.addEventListener('click', function () {
          selectedOption = Number(btn.getAttribute('data-option-index'));
          optionButtons.forEach(function (b) {
            b.classList.remove('border-primary', 'bg-primary/5');
          });
          btn.classList.add('border-primary', 'bg-primary/5');
          if (nextButton) nextButton.disabled = false;
        });
      });

      if (nextButton) {
        nextButton.addEventListener('click', function () {
          if (selectedOption === null) return;
          if (selectedOption === q.correctIndex) score++;

          if (currentIndex < questions.length - 1) {
            currentIndex++;
            renderQuestion();
          } else {
            renderResult();
          }
        });
      }
    }

    function renderResult() {
      var result = getResultFor(score);

      container.innerHTML =
        '<div class="rounded-3xl bg-white p-8 sm:p-10 shadow-xl ring-1 ring-slate-900/5 text-center">' +
        '<span class="inline-flex items-center justify-center rounded-full bg-accent/20 px-4 py-1 text-sm font-semibold text-primary mb-4">Tu resultado</span>' +
        '<p class="text-6xl font-heading font-bold text-primary mb-2">' +
        score +
        '<span class="text-2xl text-slate-400">/' +
        questions.length +
        '</span></p>' +
        '<h3 class="font-heading text-2xl sm:text-3xl font-bold text-primary mb-3">' +
        result.title +
        '</h3>' +
        '<p class="text-slate-600 mb-8 max-w-xl mx-auto">' +
        result.message +
        '</p>' +
        '<div class="flex flex-col sm:flex-row items-center justify-center gap-4">' +
        '<a href="' +
        config.ctaUrl +
        '" class="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-accent px-8 py-4 font-heading font-semibold text-primary shadow-lg shadow-accent/30 transition hover:-translate-y-0.5 hover:shadow-xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary">Agenda tu evaluación gratuita</a>' +
        '<button type="button" data-quiz-restart class="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full border-2 border-slate-200 px-8 py-4 font-heading font-semibold text-slate-600 transition hover:border-primary hover:text-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary">Volver a intentar</button>' +
        '</div>' +
        '</div>';

      var restartButton = container.querySelector('[data-quiz-restart]');
      if (restartButton) {
        restartButton.addEventListener('click', renderIntro);
      }
    }

    renderIntro();
  }

  /* ====================================================================
   * Bootstrap
   * ==================================================================== */
  function ready(fn) {
    if (document.readyState !== 'loading') {
      fn();
    } else {
      document.addEventListener('DOMContentLoaded', fn);
    }
  }

  ready(function () {
    initWhatsAppLinks();
    initHeaderScrollState();
    initMobileMenu();
    initDropdowns();
    initFAQAccordions();
    initScrollReveal();
    initFooterYear();
    initNetlifyForm();
    prefillLanguageFromQuery();
  });

  window.IIALearning = window.IIALearning || {};
  window.IIALearning.initQuiz = initQuiz;
})();
