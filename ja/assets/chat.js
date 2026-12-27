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
    launcher.setAttribute('aria-label', "OpenLBS\u30AA\u30F3\u30E9\u30A4\u30F3\u30AB\u30B9\u30BF\u30DE\u30FC\u30B5\u30FC\u30D3\u30B9\u3092\u958B\u304F");
    launcher.setAttribute('aria-expanded', 'false');
    launcher.setAttribute('aria-controls', 'lbsChatPanel');
    launcher.innerHTML = "<svg viewBox=\"0 0 24 24\" fill=\"none\" aria-hidden=\"true\"><path d=\"M4 5.5A2.5 2.5 0 016.5 3h11A2.5 2.5 0 0120 5.5v7A2.5 2.5 0 0117.5 15H11l-4.5 4v-4.1A2.5 2.5 0 014 12.5v-7z\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linejoin=\"round\"/><path d=\"M8 8.5h8M8 11.5h5\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linecap=\"round\"/></svg><span>\u81EA\u52D5\u5316\u3055\u308C\u305F\u9867\u5BA2\u30B5\u30FC\u30D3\u30B9</span>";
    var panel = document.createElement('div');
    panel.id = 'lbsChatPanel';
    panel.className = 'lbs-chat-panel';
    panel.setAttribute('role', 'dialog');
    panel.setAttribute('aria-modal', 'false');
    panel.setAttribute('aria-label', "OpenLBS\u81EA\u52D5\u30AB\u30B9\u30BF\u30DE\u30FC\u30B5\u30FC\u30D3\u30B9");
    panel.setAttribute('aria-hidden', 'true');
    panel.innerHTML = '' + '<div class="lbs-chat-head">' + "<div><div class=\"lbs-chat-title\">OpenLBS\u81EA\u52D5\u30AB\u30B9\u30BF\u30DE\u30FC\u30B5\u30FC\u30D3\u30B9</div><div class=\"lbs-chat-status\">\u81EA\u52D5\u5FDC\u7B54 \xB7 \u8907\u96D1\u306A\u8CEA\u554F\u3092\u30D3\u30B8\u30CD\u30B9\u306B\u8EE2\u9001</div></div>" + "<button type=\"button\" class=\"lbs-chat-close\" id=\"lbsChatClose\" aria-label=\"\u30AA\u30F3\u30E9\u30A4\u30F3\u30AB\u30B9\u30BF\u30DE\u30FC\u30B5\u30FC\u30D3\u30B9\u3092\u7D42\u4E86\u3059\u308B\">\xD7</button>" + '</div>' + '<div class="lbs-chat-body">' + '<div class="lbs-chat-messages" id="lbsChatMessages" role="log" aria-live="polite"></div>' + '<form class="lbs-chat-form" id="lbsChatForm" novalidate>' + "<div class=\"lbs-chat-form-title\">\u9023\u7D61\u5148\u60C5\u5831\u3092\u6B8B\u3057\u3066\u4F01\u696D\u306B\u8EE2\u9001\u3059\u308B</div>" + '<div class="lbs-chat-form-row">' + "<label class=\"lbs-chat-field\"><span>\u96FB\u8A71</span><input type=\"text\" name=\"name\" autocomplete=\"name\" placeholder=\"\u30CA\u30CA\u306E\u96FB\u8A71\u756A\u53F7\"></label>" + "<label class=\"lbs-chat-field\"><span>\u4F1A\u793E/\u90E8\u9580</span><input type=\"text\" name=\"company\" autocomplete=\"organization\" placeholder=\"\u30AF\u30E9\u30D6 \u30CB\u30EB\u30F4\u30A1\u30FC\u30CA\"></label>" + '</div>' + "<label class=\"lbs-chat-field\"><span>\u643A\u5E2F\u96FB\u8A71\u307E\u305F\u306F\u30E1\u30FC\u30EB</span><input type=\"text\" name=\"contact\" autocomplete=\"email\" placeholder=\"\u304A\u51FA\u7248\u306B\u95A2\u3059\u308B\u4E8B\u9805\"></label>" + "<label class=\"lbs-chat-field\"><span>\u89E3\u6C7A\u3059\u3079\u304D\u554F\u984C</span><textarea name=\"need\" rows=\"2\" placeholder=\"\u7AEF\u672B\u6A5F\u7A2E/\u30A4\u30F3\u30DD\u30FC\u30C8\u74B0\u5883/\u30CA\u30EC\u30C3\u30B8\u6A5F\u80FD\"></textarea></label>" + "<div class=\"lbs-chat-form-row lbs-chat-hidden\" aria-hidden=\"true\"><label class=\"lbs-chat-field\"><span>Web\u30B5\u30A4\u30C8</span><input type=\"text\" name=\"website\" tabindex=\"-1\" autocomplete=\"off\"></label></div>" + '<div class="lbs-chat-form-actions">' + "<button type=\"submit\" class=\"lbs-chat-primary\" id=\"lbsChatSubmit\">\u30D3\u30B8\u30CD\u30B9\u306B\u63D0\u51FA\u3059\u308B</button>" + "<button type=\"button\" class=\"lbs-chat-secondary\" id=\"lbsChatCancel\">\u4ECA\u306F\u5FC5\u8981\u3042\u308A\u307E\u305B\u3093\u3002\u5F15\u304D\u7D9A\u304D\u76F8\u8AC7\u3057\u3066\u304F\u3060\u3055\u3044</button>" + '</div>' + "<p class=\"lbs-chat-form-note\">\u3042\u306A\u305F\u3078\u306E\u9023\u7D61\u3068\u30D7\u30ED\u30B8\u30A7\u30AF\u30C8\u3068\u306E\u30B3\u30DF\u30E5\u30CB\u30B1\u30FC\u30B7\u30E7\u30F3\u306B\u306E\u307F\u4F7F\u7528\u3055\u308C\u307E\u3059\u3002\u5B9F\u8ECA\u306E\u8ECC\u8DE1\u3084\u500B\u4EBA\u306E\u6A5F\u5BC6\u30C7\u30FC\u30BF\u3092\u9001\u4FE1\u3057\u306A\u3044\u3067\u304F\u3060\u3055\u3044\u3002</p>" + '<p class="lbs-chat-form-status" id="lbsChatFormStatus" aria-live="polite"></p>' + '</form>' + '</div>' + '<div class="lbs-chat-quick" id="lbsChatQuick"></div>' + '<div class="lbs-chat-composer">' + "<input type=\"text\" id=\"lbsChatInput\" aria-label=\"\u8CEA\u554F\u3059\u308B\" placeholder=\"\u300C\u30D7\u30E9\u30A4\u30D9\u30FC\u30C8\u3067\u5165\u529B\u3067\u304D\u307E\u3059\u304B?\u300D\u306A\u3069\u306E\u8CEA\u554F\u3092\u5165\u529B\u3057\u307E\u3059\u3002\" autocomplete=\"off\" maxlength=\"200\">" + "<button type=\"button\" class=\"lbs-chat-send\" id=\"lbsChatSend\">\u9001\u4FE1</button>" + '</div>';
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
          showForm("\u516C\u5F0F\u30B5\u30A4\u30C8\u306E\u81EA\u52D5\u30AB\u30B9\u30BF\u30DE\u30FC\u30B5\u30FC\u30D3\u30B9\u3067\u76F8\u8AC7\u3059\u308B");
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
              showForm("\u516C\u5F0F\u30B5\u30A4\u30C8\u306E\u81EA\u52D5\u30AB\u30B9\u30BF\u30DE\u30FC\u30B5\u30FC\u30D3\u30B9\u3067\u76F8\u8AC7\u3059\u308B");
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
        formStatus.textContent = "\u304A\u540D\u524D\u3068\u643A\u5E2F\u96FB\u8A71\u307E\u305F\u306F\u30E1\u30FC\u30EB\u30A2\u30C9\u30EC\u30B9\u3092\u3054\u8A18\u5165\u304F\u3060\u3055\u3044\u3002";
        (name ? form.querySelector('[name="contact"]') : form.querySelector('[name="name"]')).focus();
        return;
      }
      submitBtn.disabled = true;
      submitBtn.textContent = "\u9001\u4FE1\u4E2D...";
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
          need: need || "\u516C\u5F0F\u30B5\u30A4\u30C8\u306E\u81EA\u52D5\u30AB\u30B9\u30BF\u30DE\u30FC\u30B5\u30FC\u30D3\u30B9\u3067\u76F8\u8AC7\u3059\u308B",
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
          if (!resp.ok || !data.ok) throw new Error(data.error || "\u9001\u4FE1\u306B\u5931\u6557\u3057\u307E\u3057\u305F");
          return data;
        });
      }).then(function () {
        showBot("\u53D7\u4ED8\u5F8C\u3001\u55B6\u696D\u6642\u9593\u5185\u306B\u62C5\u5F53\u8005\u3088\u308A\u3054\u9023\u7D61\u3055\u305B\u3066\u3044\u305F\u3060\u304D\u307E\u3059\u3002 400-1515-400 \u306B\u76F4\u63A5\u96FB\u8A71\u3059\u308B\u304B\u3001yulei010@163.com \u306B\u96FB\u5B50\u30E1\u30FC\u30EB\u3092\u9001\u4FE1\u3059\u308B\u3053\u3068\u3082\u3067\u304D\u307E\u3059\u3002");
        form.reset();
        formStatus.textContent = '';
        track('chat_lead_submit', {
          page: location.pathname,
          topic: lastTopic || 'chat'
        });
        setTimeout(function () {
          hideForm();
          showBot("\u305D\u306E\u4ED6\u3054\u8CEA\u554F\u304C\u3054\u3056\u3044\u307E\u3057\u305F\u3089\u3001\u4E0B\u306E\u30DC\u30BF\u30F3\u3092\u30AF\u30EA\u30C3\u30AF\u3057\u3066\u304F\u3060\u3055\u3044\u3002");
        }, 300);
      }).catch(function (err) {
        formStatus.textContent = "\u9001\u4FE1\u306B\u5931\u6557\u3057\u307E\u3057\u305F\u3002\u5F8C\u3067\u3082\u3046\u4E00\u5EA6\u8A66\u3059\u304B\u3001400-1515-400 \u306B\u76F4\u63A5\u96FB\u8A71\u3057\u3066\u304F\u3060\u3055\u3044\u3002";
      }).then(function () {
        submitBtn.disabled = false;
        submitBtn.textContent = "\u30D3\u30B8\u30CD\u30B9\u306B\u63D0\u51FA\u3059\u308B";
      });
    });
    cancel.addEventListener('click', hideForm);
    showBot("\u3053\u3093\u306B\u3061\u306F\u3001OpenLBS\u81EA\u52D5\u30AB\u30B9\u30BF\u30DE\u30FC\u30B5\u30FC\u30D3\u30B9\u3067\u3059\u3002\u4EE5\u4E0B\u306E FAQ \u3092\u30AF\u30EA\u30C3\u30AF\u3059\u308B\u304B\u3001\u8CEA\u554F\u3092\u76F4\u63A5\u5165\u529B\u3067\u304D\u307E\u3059\u3002\u8907\u96D1\u306A\u8CEA\u554F\u3092\u8A18\u9332\u3057\u3001\u4F01\u696D\u306B\u8EE2\u9001\u3057\u307E\u3059\u3002");
    if (!KB.quick.length) quickBox.classList.add('lbs-chat-hidden');
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);else boot();
})();