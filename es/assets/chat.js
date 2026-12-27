(function () {
  'use strict';

  if (window.__lbsChatWidgetLoaded) return;
  window.__lbsChatWidgetLoaded = true;
  var KB = window.OPENLBS_KB || {
    quick: [],
    topics: []
  };
  var lastTopic = null;
  function track(name, extra) {
    try {
      if (window.OPENLBS_ANALYTICS && window.OPENLBS_ANALYTICS.track) window.OPENLBS_ANALYTICS.track(name, extra);
    } catch (e) {}
    try {
      var u = '/track?event=' + encodeURIComponent(name) + '&path=' + encodeURIComponent(location.pathname);
      if (extra) {
        Object.keys(extra).forEach(function (k) {
          u += '&' + encodeURIComponent(k) + '=' + encodeURIComponent(String(extra[k]));
        });
      }
      if (navigator.sendBeacon) navigator.sendBeacon(u, '');else {
        var img = new Image();
        img.src = u;
      }
    } catch (e) {}
  }
  function logQuestion(text, matched, topicId) {
    try {
      if (!text) return;
      fetch('/api/question', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          question: text,
          page: location.pathname,
          matched: !!matched,
          topic: topicId || ''
        })
      }).catch(function () {});
    } catch (e) {}
  }
  function esc(value) {
    return String(value == null ? '' : value).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }
  function boot() {
    if (document.getElementById('lbsChatLauncher')) return;
    var launcher = document.createElement('button');
    launcher.type = 'button';
    launcher.id = 'lbsChatLauncher';
    launcher.className = 'lbs-chat-launcher';
    launcher.setAttribute('aria-label', "Abra el servicio de atenci\xF3n al cliente en l\xEDnea OpenLBS");
    launcher.setAttribute('aria-expanded', 'false');
    launcher.setAttribute('aria-controls', 'lbsChatPanel');
    launcher.innerHTML = "<svg viewBox=\"0 0 24 24\" fill=\"none\" aria-hidden=\"true\"><path d=\"M4 5.5A2.5 2.5 0 016.5 3h11A2.5 2.5 0 0120 5.5v7A2.5 2.5 0 0117.5 15H11l-4.5 4v-4.1A2.5 2.5 0 014 12.5v-7z\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linejoin=\"round\"/><path d=\"M8 8.5h8M8 11.5h5\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linecap=\"round\"/></svg> <span>Servicio al cliente automatizado</span>";
    var panel = document.createElement('div');
    panel.id = 'lbsChatPanel';
    panel.className = 'lbs-chat-panel';
    panel.setAttribute('role', 'dialog');
    panel.setAttribute('aria-modal', 'false');
    panel.setAttribute('aria-label', "OpenLBS servicio al cliente autom\xE1tico");
    panel.setAttribute('aria-hidden', 'true');
    panel.innerHTML = '' + '<div class="lbs-chat-head">' + "<div><div class=\"lbs-chat-title\">OpenLBS servicio al cliente autom\xE1tico</div><div class=\"lbs-chat-status\"> Respuesta autom\xE1tica\xB7Transferir preguntas complejas al negocio</div></div>" + "<button type=\"button\" class=\"lbs-chat-close\" id=\"lbsChatClose\" aria-label=\"Cerrar el servicio de atenci\xF3n al cliente online\">\xD7</button>" + '</div>' + '<div class="lbs-chat-body">' + '<div class="lbs-chat-messages" id="lbsChatMessages" role="log" aria-live="polite"></div>' + '<form class="lbs-chat-form" id="lbsChatForm" novalidate>' + "<div class=\"lbs-chat-form-title\">Deje informaci\xF3n de contacto y reenv\xEDela a la empresa.</div>" + '<div class="lbs-chat-form-row">' + "<label class=\"lbs-chat-field\"><span>llamar</span><input type=\"text\" name=\"name\" autocomplete=\"name\" placeholder=\"como llamarte\"></label>" + "<label class=\"lbs-chat-field\"><span>Empresa/unidad</span><input type=\"text\" name=\"company\" autocomplete=\"organization\" placeholder=\"empresa o unidad\"></label>" + '</div>' + "<label class=\"lbs-chat-field\"><span>Tel\xE9fono m\xF3vil o correo electr\xF3nico</span><input type=\"text\" name=\"contact\" autocomplete=\"email\" placeholder=\"Para que podamos responderte\"></label>" + "<label class=\"lbs-chat-field\"><span>Problema por resolver</span> <textarea name=\"need\" rows=\"2\" placeholder=\"Modelo de terminal/Entorno de implementaci\xF3n/Capacidades que desea conocer\"></textarea></label>" + "<div class=\"lbs-chat-form-row lbs-chat-hidden\" aria-hidden=\"true\"><label class=\"lbs-chat-field\"><span>sitio web</span><input type=\"text\" name=\"website\" tabindex=\"-1\" autocomplete=\"off\"></label></div>" + '<div class="lbs-chat-form-actions">' + "<button type=\"submit\" class=\"lbs-chat-primary\" id=\"lbsChatSubmit\">Enviar a negocios</button>" + "<button type=\"button\" class=\"lbs-chat-secondary\" id=\"lbsChatCancel\">No es necesario por ahora, contin\xFAa consultando</button>" + '</div>' + "<p class=\"lbs-chat-form-note\">Solo se utiliza para contactarlo y comunicarnos con el proyecto. No env\xEDe pistas de veh\xEDculos reales ni datos personales confidenciales.</p>" + '<p class="lbs-chat-form-status" id="lbsChatFormStatus" aria-live="polite"></p>' + '</form>' + '</div>' + '<div class="lbs-chat-quick" id="lbsChatQuick"></div>' + '<div class="lbs-chat-composer">' + "<input type=\"text\" id=\"lbsChatInput\" aria-label=\"Introducir pregunta\" placeholder=\"Introduzca una pregunta como, por ejemplo: \xBFSe puede implementar de forma privada?\" autocomplete=\"off\" maxlength=\"200\">" + "<button type=\"button\" class=\"lbs-chat-send\" id=\"lbsChatSend\">enviar</button>" + '</div>';
    document.body.appendChild(launcher);
    document.body.appendChild(panel);
    var messages = document.getElementById('lbsChatMessages');
    var quickBox = document.getElementById('lbsChatQuick');
    var composer = panel.querySelector('.lbs-chat-composer');
    var input = document.getElementById('lbsChatInput');
    var sendBtn = document.getElementById('lbsChatSend');
    var form = document.getElementById('lbsChatForm');
    var cancel = document.getElementById('lbsChatCancel');
    var formStatus = document.getElementById('lbsChatFormStatus');
    var submitBtn = document.getElementById('lbsChatSubmit');
    function scrollMessages() {
      messages.scrollTop = messages.scrollHeight;
    }
    function showBot(html) {
      var row = document.createElement('div');
      row.className = 'lbs-chat-msg bot';
      var bubble = document.createElement('div');
      bubble.className = 'lbs-chat-bubble';
      bubble.innerHTML = html;
      row.appendChild(bubble);
      messages.appendChild(row);
      scrollMessages();
    }
    function showUser(text) {
      var row = document.createElement('div');
      row.className = 'lbs-chat-msg user';
      var bubble = document.createElement('div');
      bubble.className = 'lbs-chat-bubble';
      bubble.textContent = text;
      row.appendChild(bubble);
      messages.appendChild(row);
      scrollMessages();
    }
    function findTopic(text) {
      var t = String(text || '').toLowerCase();
      for (var i = 0; i < KB.topics.length; i++) {
        var topic = KB.topics[i];
        for (var j = 0; j < topic.patterns.length; j++) {
          if (t.indexOf(String(topic.patterns[j]).toLowerCase()) >= 0) return topic;
        }
      }
      return null;
    }
    function showForm(prefill) {
      form.classList.add('open');
      quickBox.classList.add('lbs-chat-hidden');
      composer.classList.add('lbs-chat-hidden');
      if (prefill) {
        var need = form.querySelector('[name="need"]');
        if (need && !need.value) need.value = prefill;
      }
      var name = form.querySelector('[name="name"]');
      if (name) name.focus();
    }
    function hideForm() {
      form.classList.remove('open');
      quickBox.classList.remove('lbs-chat-hidden');
      composer.classList.remove('lbs-chat-hidden');
      formStatus.textContent = '';
      input.focus();
    }
    function handleText(text, quickId) {
      text = String(text || '').trim();
      if (!text) return;
      showUser(text);
      var topic = null;
      if (quickId) {
        for (var i = 0; i < KB.topics.length; i++) {
          if (KB.topics[i].id === quickId) {
            topic = KB.topics[i];
            break;
          }
        }
      }
      if (!topic) topic = findTopic(text);
      lastTopic = topic ? topic.id : null;
      logQuestion(text, !!topic, lastTopic);
      setTimeout(function () {
        showBot(topic ? topic.answer : KB.fallback);
        if (topic && topic.action === 'form') {
          track('chat_contact_form', {
            page: location.pathname
          });
          showForm("Consulta a trav\xE9s del servicio de atenci\xF3n al cliente autom\xE1tico en la web oficial");
        }
      }, 280);
      if (!quickId) {
        track('chat_question', {
          page: location.pathname,
          topic: lastTopic || 'unknown'
        });
      }
    }
    if (quickBox) {
      KB.quick.forEach(function (q) {
        var b = document.createElement('button');
        b.type = 'button';
        b.textContent = q.label;
        b.addEventListener('click', function () {
          var topic = null;
          for (var i = 0; i < KB.topics.length; i++) if (KB.topics[i].id === q.id) topic = KB.topics[i];
          lastTopic = q.id;
          track('chat_quick', {
            page: location.pathname,
            topic: q.id
          });
          showUser(q.label);
          logQuestion(q.label, !!topic, q.id);
          setTimeout(function () {
            showBot(topic ? topic.answer : KB.fallback);
            if (topic && topic.action === 'form') {
              track('chat_contact_form', {
                page: location.pathname
              });
              showForm("Consulta a trav\xE9s del servicio de atenci\xF3n al cliente autom\xE1tico en la web oficial");
            }
          }, 280);
        });
        quickBox.appendChild(b);
      });
    }
    function open() {
      panel.classList.add('open');
      panel.setAttribute('aria-hidden', 'false');
      launcher.setAttribute('aria-expanded', 'true');
      launcher.style.display = 'none';
      if (form.classList.contains('open')) {
        var n = form.querySelector('[name="name"]');
        if (n) n.focus();
      } else input.focus();
      track('chat_open', {
        page: location.pathname
      });
    }
    function close() {
      panel.classList.remove('open');
      panel.setAttribute('aria-hidden', 'true');
      launcher.setAttribute('aria-expanded', 'false');
      launcher.style.display = '';
      launcher.focus();
    }
    launcher.addEventListener('click', open);
    document.getElementById('lbsChatClose').addEventListener('click', close);
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && panel.classList.contains('open')) close();
    });
    function sendFromInput() {
      var v = (input.value || '').trim();
      if (!v) return;
      input.value = '';
      handleText(v, null);
    }
    sendBtn.addEventListener('click', sendFromInput);
    input.addEventListener('keydown', function (e) {
      if (e.key === 'Enter') {
        e.preventDefault();
        sendFromInput();
      }
    });

    // Keep lastTopic available for form context even after async replies.
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var name = (form.querySelector('[name="name"]').value || '').trim();
      var company = (form.querySelector('[name="company"]').value || '').trim();
      var contact = (form.querySelector('[name="contact"]').value || '').trim();
      var need = (form.querySelector('[name="need"]').value || '').trim();
      var website = (form.querySelector('[name="website"]').value || '').trim();
      formStatus.textContent = '';
      if (!name || !contact) {
        formStatus.textContent = "Por favor introduzca su nombre y tel\xE9fono m\xF3vil o direcci\xF3n de correo electr\xF3nico.";
        (name ? form.querySelector('[name="contact"]') : form.querySelector('[name="name"]')).focus();
        return;
      }
      submitBtn.disabled = true;
      submitBtn.textContent = "Sumisi\xF3n...";
      fetch('/api/lead', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          name: name,
          company: company,
          contact: contact,
          scene: 'chat',
          need: need || "Consulta a trav\xE9s del servicio de atenci\xF3n al cliente autom\xE1tico en la web oficial",
          website: website,
          page: location.pathname,
          source: window.OPENLBS_ATTR && window.OPENLBS_ATTR.source || '',
          utm_source: window.OPENLBS_ATTR && window.OPENLBS_ATTR.utm_source || '',
          utm_medium: window.OPENLBS_ATTR && window.OPENLBS_ATTR.utm_medium || '',
          utm_campaign: window.OPENLBS_ATTR && window.OPENLBS_ATTR.utm_campaign || '',
          utm_term: window.OPENLBS_ATTR && window.OPENLBS_ATTR.utm_term || '',
          utm_content: window.OPENLBS_ATTR && window.OPENLBS_ATTR.utm_content || '',
          landing: window.OPENLBS_ATTR && window.OPENLBS_ATTR.landing || '',
          referrer: window.OPENLBS_ATTR && window.OPENLBS_ATTR.referrer || '',
          click_id: window.OPENLBS_ATTR && (window.OPENLBS_ATTR.gclid || window.OPENLBS_ATTR.bd_vid || window.OPENLBS_ATTR.msclkid) || '',
          session_id: window.OPENLBS_ANALYTICS && window.OPENLBS_ANALYTICS.sessionId() || ''
        })
      }).then(function (resp) {
        return resp.json().catch(function () {
          return {};
        }).then(function (data) {
          if (!resp.ok || !data.ok) throw new Error(data.error || "Env\xEDo fallido");
          return data;
        });
      }).then(function () {
        showBot("Recibido, el negocio se pondr\xE1 en contacto con usted en horario laboral. Tambi\xE9n puede llamar directamente al 400-1515-400 o enviar un correo electr\xF3nico a yulei010@163.com.");
        form.reset();
        formStatus.textContent = '';
        track('chat_lead_submit', {
          page: location.pathname,
          topic: lastTopic || 'chat'
        });
        setTimeout(function () {
          hideForm();
          showBot("Si tiene alguna otra pregunta, haga clic en el bot\xF3n a continuaci\xF3n.");
        }, 300);
      }).catch(function (err) {
        formStatus.textContent = "El env\xEDo fall\xF3. Vuelva a intentarlo m\xE1s tarde o llame directamente al 400-1515-400.";
      }).then(function () {
        submitBtn.disabled = false;
        submitBtn.textContent = "Enviar a negocios";
      });
    });
    cancel.addEventListener('click', hideForm);
    showBot("Hola, soy OpenLBS servicio al cliente autom\xE1tico. Puede hacer clic en las preguntas frecuentes a continuaci\xF3n o ingresar la pregunta directamente; Registrar\xE9 preguntas complejas y las reenviar\xE9 a la empresa.");
    if (!KB.quick.length) quickBox.classList.add('lbs-chat-hidden');
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);else boot();
})();