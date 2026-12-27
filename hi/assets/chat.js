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
    launcher.setAttribute('aria-label', "OpenLBS \u0911\u0928\u0932\u093E\u0907\u0928 \u0917\u094D\u0930\u093E\u0939\u0915 \u0938\u0947\u0935\u093E \u0916\u094B\u0932\u0947\u0902");
    launcher.setAttribute('aria-expanded', 'false');
    launcher.setAttribute('aria-controls', 'lbsChatPanel');
    launcher.innerHTML = "<svg viewBox=\"0 0 24 24\" fill=\"none\" aria-hidden=\"true\"><path d=\"M4 5.5A2.5 2.5 0 016.5 3h11A2.5 2.5 0 0120 5.5v7A2.5 2.5 0 0117.5 15H11l-4.5 4v-4.1A2.5 2.5 0 014 12.5v-7z\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linejoin=\"round\"/><path d=\"M8 8.5h8M8 11.5h5\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linecap=\"round\"/></svg> <span>\u0938\u094D\u0935\u091A\u093E\u0932\u093F\u0924 \u0917\u094D\u0930\u093E\u0939\u0915 \u0938\u0947\u0935\u093E</span>";
    var panel = document.createElement('div');
    panel.id = 'lbsChatPanel';
    panel.className = 'lbs-chat-panel';
    panel.setAttribute('role', 'dialog');
    panel.setAttribute('aria-modal', 'false');
    panel.setAttribute('aria-label', "OpenLBS \u0938\u094D\u0935\u091A\u093E\u0932\u093F\u0924 \u0917\u094D\u0930\u093E\u0939\u0915 \u0938\u0947\u0935\u093E");
    panel.setAttribute('aria-hidden', 'true');
    panel.innerHTML = '' + '<div class="lbs-chat-head">' + "<div><div class=\"lbs-chat-title\">OpenLBS \u0938\u094D\u0935\u091A\u093E\u0932\u093F\u0924 \u0917\u094D\u0930\u093E\u0939\u0915 \u0938\u0947\u0935\u093E</div><div class=\"lbs-chat-status\"> \u0938\u094D\u0935\u091A\u093E\u0932\u093F\u0924 \u092A\u094D\u0930\u0924\u093F\u0915\u094D\u0930\u093F\u092F\u093E\xB7\u091C\u091F\u093F\u0932 \u092A\u094D\u0930\u0936\u094D\u0928\u094B\u0902 \u0915\u094B \u0935\u094D\u092F\u0935\u0938\u093E\u092F \u092E\u0947\u0902 \u0938\u094D\u0925\u093E\u0928\u093E\u0902\u0924\u0930\u093F\u0924 \u0915\u0930\u0947\u0902</div></div>" + "<button type=\"button\" class=\"lbs-chat-close\" id=\"lbsChatClose\" aria-label=\"\u0911\u0928\u0932\u093E\u0907\u0928 \u0917\u094D\u0930\u093E\u0939\u0915 \u0938\u0947\u0935\u093E \u092C\u0902\u0926 \u0915\u0930\u0947\u0902\">\xD7</button>" + '</div>' + '<div class="lbs-chat-body">' + '<div class="lbs-chat-messages" id="lbsChatMessages" role="log" aria-live="polite"></div>' + '<form class="lbs-chat-form" id="lbsChatForm" novalidate>' + "<div class=\"lbs-chat-form-title\">\u0938\u0902\u092A\u0930\u094D\u0915 \u091C\u093E\u0928\u0915\u093E\u0930\u0940 \u091B\u094B\u0921\u093C\u0947\u0902 \u0914\u0930 \u0907\u0938\u0947 \u0935\u094D\u092F\u0935\u0938\u093E\u092F \u0915\u094B \u0905\u0917\u094D\u0930\u0947\u0937\u093F\u0924 \u0915\u0930\u0947\u0902</div>" + '<div class="lbs-chat-form-row">' + "<label class=\"lbs-chat-field\"><span>\u092A\u0941\u0915\u093E\u0930\u0928\u093E</span><input type=\"text\" name=\"name\" autocomplete=\"name\" placeholder=\"\u0906\u092A\u0915\u094B \u0915\u0948\u0938\u0947 \u0915\u0949\u0932 \u0915\u0930\u0947\u0902\"></label>" + "<label class=\"lbs-chat-field\"><span>\u0915\u0902\u092A\u0928\u0940/\u0907\u0915\u093E\u0908</span><input type=\"text\" name=\"company\" autocomplete=\"organization\" placeholder=\"\u0915\u0902\u092A\u0928\u0940 \u092F\u093E \u0907\u0915\u093E\u0908\"></label>" + '</div>' + "<label class=\"lbs-chat-field\"><span>\u092E\u094B\u092C\u093E\u0907\u0932 \u092B\u093C\u094B\u0928 \u092F\u093E \u0908\u092E\u0947\u0932</span><input type=\"text\" name=\"contact\" autocomplete=\"email\" placeholder=\"\u0924\u093E\u0915\u093F \u0939\u092E \u0906\u092A\u0915\u094B \u0930\u093F\u092A\u094D\u0932\u093E\u0908 \u0915\u0930 \u0938\u0915\u0947\u0902\"></label>" + "<label class=\"lbs-chat-field\"><span>\u0938\u092E\u0938\u094D\u092F\u093E \u0915\u093E \u0938\u092E\u093E\u0927\u093E\u0928 \u0915\u0930\u0928\u093E \u0939\u094B\u0917\u093E</span> <textarea name=\"need\" rows=\"2\" placeholder=\"\u091F\u0930\u094D\u092E\u093F\u0928\u0932 \u092E\u0949\u0921\u0932/\u092A\u0930\u093F\u0928\u093F\u092F\u094B\u091C\u0928 \u0935\u093E\u0924\u093E\u0935\u0930\u0923/\u0915\u094D\u0937\u092E\u0924\u093E\u0913\u0902 \u0915\u0947 \u092C\u093E\u0930\u0947 \u092E\u0947\u0902 \u0906\u092A \u091C\u093E\u0928\u0928\u093E \u091A\u093E\u0939\u0924\u0947 \u0939\u0948\u0902\"></textarea></label>" + "<div class=\"lbs-chat-form-row lbs-chat-hidden\" aria-hidden=\"true\"><label class=\"lbs-chat-field\"><span>\u0935\u0947\u092C\u0938\u093E\u0907\u091F</span><input type=\"text\" name=\"website\" tabindex=\"-1\" autocomplete=\"off\"></label></div>" + '<div class="lbs-chat-form-actions">' + "<button type=\"submit\" class=\"lbs-chat-primary\" id=\"lbsChatSubmit\">\u0935\u094D\u092F\u0935\u0938\u093E\u092F \u0915\u0947 \u0932\u093F\u090F \u092A\u094D\u0930\u0938\u094D\u0924\u0941\u0924 \u0915\u0930\u0947\u0902</button>" + "<button type=\"button\" class=\"lbs-chat-secondary\" id=\"lbsChatCancel\">\u0905\u092D\u0940 \u0915\u094B\u0908 \u091C\u093C\u0930\u0942\u0930\u0924 \u0928\u0939\u0940\u0902, \u092A\u0930\u093E\u092E\u0930\u094D\u0936 \u091C\u093E\u0930\u0940 \u0930\u0916\u0947\u0902</button>" + '</div>' + "<p class=\"lbs-chat-form-note\">\u0915\u0947\u0935\u0932 \u0906\u092A\u0938\u0947 \u0938\u0902\u092A\u0930\u094D\u0915 \u0915\u0930\u0928\u0947 \u0914\u0930 \u092A\u094D\u0930\u094B\u091C\u0947\u0915\u094D\u091F \u0915\u0947 \u0938\u093E\u0925 \u0938\u0902\u0935\u093E\u0926 \u0915\u0930\u0928\u0947 \u0915\u0947 \u0932\u093F\u090F \u0909\u092A\u092F\u094B\u0917 \u0915\u093F\u092F\u093E \u091C\u093E\u0924\u093E \u0939\u0948\u0964 \u0915\u0943\u092A\u092F\u093E \u0935\u093E\u0938\u094D\u0924\u0935\u093F\u0915 \u0935\u093E\u0939\u0928 \u091F\u094D\u0930\u0948\u0915 \u092F\u093E \u0935\u094D\u092F\u0915\u094D\u0924\u093F\u0917\u0924 \u0938\u0902\u0935\u0947\u0926\u0928\u0936\u0940\u0932 \u0921\u0947\u091F\u093E \u0938\u092C\u092E\u093F\u091F \u0928 \u0915\u0930\u0947\u0902\u0964</p>" + '<p class="lbs-chat-form-status" id="lbsChatFormStatus" aria-live="polite"></p>' + '</form>' + '</div>' + '<div class="lbs-chat-quick" id="lbsChatQuick"></div>' + '<div class="lbs-chat-composer">' + "<input type=\"text\" id=\"lbsChatInput\" aria-label=\"\u092A\u094D\u0930\u0936\u094D\u0928 \u0926\u0930\u094D\u091C \u0915\u0930\u0947\u0902\" placeholder=\"\u090F\u0915 \u092A\u094D\u0930\u0936\u094D\u0928 \u0926\u0930\u094D\u091C \u0915\u0930\u0947\u0902, \u091C\u0948\u0938\u0947: \u0915\u094D\u092F\u093E \u0907\u0938\u0947 \u0928\u093F\u091C\u0940 \u0924\u094C\u0930 \u092A\u0930 \u0924\u0948\u0928\u093E\u0924 \u0915\u093F\u092F\u093E \u091C\u093E \u0938\u0915\u0924\u093E \u0939\u0948?\" autocomplete=\"off\" maxlength=\"200\">" + "<button type=\"button\" class=\"lbs-chat-send\" id=\"lbsChatSend\">\u092D\u0947\u091C\u0928\u093E</button>" + '</div>';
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
          showForm("\u0906\u0927\u093F\u0915\u093E\u0930\u093F\u0915 \u0935\u0947\u092C\u0938\u093E\u0907\u091F \u092A\u0930 \u0938\u094D\u0935\u091A\u093E\u0932\u093F\u0924 \u0917\u094D\u0930\u093E\u0939\u0915 \u0938\u0947\u0935\u093E \u0915\u0947 \u092E\u093E\u0927\u094D\u092F\u092E \u0938\u0947 \u092A\u0930\u093E\u092E\u0930\u094D\u0936 \u0932\u0947\u0902");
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
              showForm("\u0906\u0927\u093F\u0915\u093E\u0930\u093F\u0915 \u0935\u0947\u092C\u0938\u093E\u0907\u091F \u092A\u0930 \u0938\u094D\u0935\u091A\u093E\u0932\u093F\u0924 \u0917\u094D\u0930\u093E\u0939\u0915 \u0938\u0947\u0935\u093E \u0915\u0947 \u092E\u093E\u0927\u094D\u092F\u092E \u0938\u0947 \u092A\u0930\u093E\u092E\u0930\u094D\u0936 \u0932\u0947\u0902");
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
        formStatus.textContent = "\u0915\u0943\u092A\u092F\u093E \u0905\u092A\u0928\u093E \u0928\u093E\u092E \u0914\u0930 \u092E\u094B\u092C\u093E\u0907\u0932 \u092B\u094B\u0928 \u092F\u093E \u0908\u092E\u0947\u0932 \u092A\u0924\u093E \u092D\u0930\u0947\u0902\u0964";
        (name ? form.querySelector('[name="contact"]') : form.querySelector('[name="name"]')).focus();
        return;
      }
      submitBtn.disabled = true;
      submitBtn.textContent = "\u0938\u092C\u092E\u093F\u091F \u0915\u093F\u092F\u093E \u091C\u093E \u0930\u0939\u093E \u0939\u0948...";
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
          need: need || "\u0906\u0927\u093F\u0915\u093E\u0930\u093F\u0915 \u0935\u0947\u092C\u0938\u093E\u0907\u091F \u092A\u0930 \u0938\u094D\u0935\u091A\u093E\u0932\u093F\u0924 \u0917\u094D\u0930\u093E\u0939\u0915 \u0938\u0947\u0935\u093E \u0915\u0947 \u092E\u093E\u0927\u094D\u092F\u092E \u0938\u0947 \u092A\u0930\u093E\u092E\u0930\u094D\u0936 \u0932\u0947\u0902",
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
          if (!resp.ok || !data.ok) throw new Error(data.error || "\u0938\u092C\u092E\u093F\u0936\u0928 \u0935\u093F\u092B\u0932");
          return data;
        });
      }).then(function () {
        showBot("\u092A\u094D\u0930\u093E\u092A\u094D\u0924, \u0935\u094D\u092F\u0935\u0938\u093E\u092F \u0915\u093E\u0930\u094D\u092F \u0918\u0902\u091F\u094B\u0902 \u0915\u0947 \u0926\u094C\u0930\u093E\u0928 \u0906\u092A\u0938\u0947 \u0938\u0902\u092A\u0930\u094D\u0915 \u0915\u0930\u0947\u0917\u093E\u0964 \u0906\u092A \u0938\u0940\u0927\u0947 400-1515-400 \u092A\u0930 \u092D\u0940 \u0915\u0949\u0932 \u0915\u0930 \u0938\u0915\u0924\u0947 \u0939\u0948\u0902 \u092F\u093E yulei010@163.com \u092A\u0930 \u0908\u092E\u0947\u0932 \u092D\u0947\u091C \u0938\u0915\u0924\u0947 \u0939\u0948\u0902\u0964");
        form.reset();
        formStatus.textContent = '';
        track('chat_lead_submit', {
          page: location.pathname,
          topic: lastTopic || 'chat'
        });
        setTimeout(function () {
          hideForm();
          showBot("\u092F\u0926\u093F \u0906\u092A\u0915\u0947 \u0915\u094B\u0908 \u0905\u0928\u094D\u092F \u092A\u094D\u0930\u0936\u094D\u0928 \u0939\u0948\u0902, \u0924\u094B \u0915\u0943\u092A\u092F\u093E \u0928\u0940\u091A\u0947 \u0926\u093F\u090F \u0917\u090F \u092C\u091F\u0928 \u092A\u0930 \u0915\u094D\u0932\u093F\u0915 \u0915\u0930\u0947\u0902\u0964");
        }, 300);
      }).catch(function (err) {
        formStatus.textContent = "\u0938\u092C\u092E\u093F\u0936\u0928 \u0935\u093F\u092B\u0932, \u0915\u0943\u092A\u092F\u093E \u092C\u093E\u0926 \u092E\u0947\u0902 \u092A\u0941\u0928\u0903 \u092A\u094D\u0930\u092F\u093E\u0938 \u0915\u0930\u0947\u0902, \u092F\u093E \u0938\u0940\u0927\u0947 400-1515-400 \u092A\u0930 \u0915\u0949\u0932 \u0915\u0930\u0947\u0902\u0964";
      }).then(function () {
        submitBtn.disabled = false;
        submitBtn.textContent = "\u0935\u094D\u092F\u0935\u0938\u093E\u092F \u0915\u0947 \u0932\u093F\u090F \u092A\u094D\u0930\u0938\u094D\u0924\u0941\u0924 \u0915\u0930\u0947\u0902";
      });
    });
    cancel.addEventListener('click', hideForm);
    showBot("\u0928\u092E\u0938\u094D\u0924\u0947, \u092E\u0948\u0902 OpenLBS \u0938\u094D\u0935\u091A\u093E\u0932\u093F\u0924 \u0917\u094D\u0930\u093E\u0939\u0915 \u0938\u0947\u0935\u093E \u0939\u0942\u0901\u0964 \u0906\u092A \u0928\u0940\u091A\u0947 \u0905\u0915\u094D\u0938\u0930 \u092A\u0942\u091B\u0947 \u091C\u093E\u0928\u0947 \u0935\u093E\u0932\u0947 \u092A\u094D\u0930\u0936\u094D\u0928 \u092A\u0930 \u0915\u094D\u0932\u093F\u0915 \u0915\u0930 \u0938\u0915\u0924\u0947 \u0939\u0948\u0902, \u092F\u093E \u0938\u0940\u0927\u0947 \u092A\u094D\u0930\u0936\u094D\u0928 \u0926\u0930\u094D\u091C \u0915\u0930 \u0938\u0915\u0924\u0947 \u0939\u0948\u0902; \u092E\u0948\u0902 \u091C\u091F\u093F\u0932 \u092A\u094D\u0930\u0936\u094D\u0928\u094B\u0902 \u0915\u094B \u0930\u093F\u0915\u0949\u0930\u094D\u0921 \u0915\u0930\u0942\u0902\u0917\u093E \u0914\u0930 \u0909\u0928\u094D\u0939\u0947\u0902 \u0935\u094D\u092F\u0935\u0938\u093E\u092F \u0915\u0947 \u0932\u093F\u090F \u0905\u0917\u094D\u0930\u0947\u0937\u093F\u0924 \u0915\u0930\u0942\u0902\u0917\u093E\u0964");
    if (!KB.quick.length) quickBox.classList.add('lbs-chat-hidden');
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);else boot();
})();