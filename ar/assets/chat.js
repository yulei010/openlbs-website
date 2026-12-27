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
    launcher.setAttribute('aria-label', "\u0627\u0641\u062A\u062D \u062E\u062F\u0645\u0629 \u0627\u0644\u0639\u0645\u0644\u0627\u0621 \u0639\u0628\u0631 \u0627\u0644\u0625\u0646\u062A\u0631\u0646\u062A OpenLBS");
    launcher.setAttribute('aria-expanded', 'false');
    launcher.setAttribute('aria-controls', 'lbsChatPanel');
    launcher.innerHTML = "<svg viewBox=\"0 0 24 24\" fill=\"none\" aria-hidden=\"true\"><path d=\"M4 5.5A2.5 2.5 0 016.5 3h11A2.5 2.5 0 0120 5.5v7A2.5 2.5 0 0117.5 15H11l-4.5 4v-4.1A2.5 2.5 0 014 12.5v-7z\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linejoin=\"round\"/><path d=\"M8 8.5h8M8 11.5h5\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linecap=\"round\"/></svg> <span>\u062E\u062F\u0645\u0629 \u0627\u0644\u0639\u0645\u0644\u0627\u0621 \u0627\u0644\u0622\u0644\u064A\u0629</span>";
    var panel = document.createElement('div');
    panel.id = 'lbsChatPanel';
    panel.className = 'lbs-chat-panel';
    panel.setAttribute('role', 'dialog');
    panel.setAttribute('aria-modal', 'false');
    panel.setAttribute('aria-label', "\u062E\u062F\u0645\u0629 \u0627\u0644\u0639\u0645\u0644\u0627\u0621 \u0627\u0644\u062A\u0644\u0642\u0627\u0626\u064A\u0629 OpenLBS");
    panel.setAttribute('aria-hidden', 'true');
    panel.innerHTML = '' + '<div class="lbs-chat-head">' + "<div style=\";text-align:right;direction:rtl\"><div class=\"lbs-chat-title\" style=\";text-align:right;direction:rtl\">\u062E\u062F\u0645\u0629 \u0627\u0644\u0639\u0645\u0644\u0627\u0621 \u0627\u0644\u062A\u0644\u0642\u0627\u0626\u064A\u0629 OpenLBS</div><div class=\"lbs-chat-status\" style=\";text-align:right;direction:rtl\"> \u0627\u0644\u0631\u062F \u0627\u0644\u062A\u0644\u0642\u0627\u0626\u064A \xB7 \u0646\u0642\u0644 \u0627\u0644\u0623\u0633\u0626\u0644\u0629 \u0627\u0644\u0645\u0639\u0642\u062F\u0629 \u0625\u0644\u0649 \u0627\u0644\u0639\u0645\u0644</div></div>" + "<button type=\"button\" class=\"lbs-chat-close\" id=\"lbsChatClose\" aria-label=\"\u0625\u063A\u0644\u0627\u0642 \u062E\u062F\u0645\u0629 \u0627\u0644\u0639\u0645\u0644\u0627\u0621 \u0639\u0628\u0631 \u0627\u0644\u0625\u0646\u062A\u0631\u0646\u062A\">\xD7</button>" + '</div>' + '<div class="lbs-chat-body">' + '<div class="lbs-chat-messages" id="lbsChatMessages" role="log" aria-live="polite"></div>' + '<form class="lbs-chat-form" id="lbsChatForm" novalidate>' + "<div class=\"lbs-chat-form-title\" style=\";text-align:right;direction:rtl\">\u062A\u0631\u0643 \u0645\u0639\u0644\u0648\u0645\u0627\u062A \u0627\u0644\u0627\u062A\u0635\u0627\u0644 \u0648\u0625\u0631\u0633\u0627\u0644\u0647\u0627 \u0625\u0644\u0649 \u0627\u0644\u0639\u0645\u0644</div>" + '<div class="lbs-chat-form-row">' + "<label class=\"lbs-chat-field\"><span>\u064A\u062A\u0635\u0644</span><input type=\"text\" name=\"name\" autocomplete=\"name\" placeholder=\"\u0643\u064A\u0641\u064A\u0629 \u0627\u0644\u0627\u062A\u0635\u0627\u0644 \u0628\u0643\"></label>" + "<label class=\"lbs-chat-field\"><span>\u0627\u0644\u0634\u0631\u0643\u0629/\u0627\u0644\u0648\u062D\u062F\u0629</span><input type=\"text\" name=\"company\" autocomplete=\"organization\" placeholder=\"\u0627\u0644\u0634\u0631\u0643\u0629 \u0623\u0648 \u0627\u0644\u0648\u062D\u062F\u0629\"></label>" + '</div>' + "<label class=\"lbs-chat-field\"><span>\u0627\u0644\u0647\u0627\u062A\u0641 \u0627\u0644\u0645\u062D\u0645\u0648\u0644 \u0623\u0648 \u0627\u0644\u0628\u0631\u064A\u062F \u0627\u0644\u0625\u0644\u0643\u062A\u0631\u0648\u0646\u064A</span><input type=\"text\" name=\"contact\" autocomplete=\"email\" placeholder=\"\u062D\u062A\u0649 \u0646\u062A\u0645\u0643\u0646 \u0645\u0646 \u0627\u0644\u0631\u062F \u0639\u0644\u064A\u0643\"></label>" + "<label class=\"lbs-chat-field\"><span>\u0627\u0644\u0645\u0634\u0643\u0644\u0629 \u0627\u0644\u062A\u064A \u064A\u062A\u0639\u064A\u0646 \u062D\u0644\u0647\u0627</span> <textarea name=\"need\" rows=\"2\" placeholder=\"\u0627\u0644\u0646\u0645\u0648\u0630\u062C \u0627\u0644\u0637\u0631\u0641\u064A/\u0628\u064A\u0626\u0629 \u0627\u0644\u0646\u0634\u0631/\u0627\u0644\u0625\u0645\u0643\u0627\u0646\u064A\u0627\u062A \u0627\u0644\u062A\u064A \u062A\u0631\u064A\u062F \u0645\u0639\u0631\u0641\u062A\u0647\u0627\"></textarea></label>" + "<div class=\"lbs-chat-form-row lbs-chat-hidden\" aria-hidden=\"true\" style=\";text-align:right;direction:rtl\"><label class=\"lbs-chat-field\"><span>\u0645\u0648\u0642\u0639 \u0625\u0644\u0643\u062A\u0631\u0648\u0646\u064A</span><input type=\"text\" name=\"website\" tabindex=\"-1\" autocomplete=\"off\"></label></div>" + '<div class="lbs-chat-form-actions">' + "<button type=\"submit\" class=\"lbs-chat-primary\" id=\"lbsChatSubmit\">\u064A\u0642\u062F\u0645 \u0625\u0644\u0649 \u0627\u0644\u0623\u0639\u0645\u0627\u0644</button>" + "<button type=\"button\" class=\"lbs-chat-secondary\" id=\"lbsChatCancel\">\u0644\u0627 \u062D\u0627\u062C\u0629 \u0627\u0644\u0622\u0646\u060C \u0645\u0648\u0627\u0635\u0644\u0629 \u0627\u0644\u062A\u0634\u0627\u0648\u0631</button>" + '</div>' + "<p class=\"lbs-chat-form-note\" style=\";text-align:right;direction:rtl\">\u062A\u0633\u062A\u062E\u062F\u0645 \u0641\u0642\u0637 \u0644\u0644\u0627\u062A\u0635\u0627\u0644 \u0628\u0643\u0645 \u0648\u0627\u0644\u062A\u0648\u0627\u0635\u0644 \u0645\u0639 \u0627\u0644\u0645\u0634\u0631\u0648\u0639. \u064A\u0631\u062C\u0649 \u0639\u062F\u0645 \u062A\u0642\u062F\u064A\u0645 \u0645\u0633\u0627\u0631\u0627\u062A \u062D\u0642\u064A\u0642\u064A\u0629 \u0644\u0644\u0645\u0631\u0643\u0628\u0629 \u0623\u0648 \u0628\u064A\u0627\u0646\u0627\u062A \u0634\u062E\u0635\u064A\u0629 \u062D\u0633\u0627\u0633\u0629.</p>" + '<p class="lbs-chat-form-status" id="lbsChatFormStatus" aria-live="polite"></p>' + '</form>' + '</div>' + '<div class="lbs-chat-quick" id="lbsChatQuick"></div>' + '<div class="lbs-chat-composer">' + "<input type=\"text\" id=\"lbsChatInput\" aria-label=\"\u0623\u062F\u062E\u0644 \u0627\u0644\u0633\u0624\u0627\u0644\" placeholder=\"\u0623\u062F\u062E\u0644 \u0633\u0624\u0627\u0644\u0627\u064B\u060C \u0645\u062B\u0644: \u0647\u0644 \u064A\u0645\u0643\u0646 \u0646\u0634\u0631\u0647 \u0628\u0634\u0643\u0644 \u062E\u0627\u0635\u061F\" autocomplete=\"off\" maxlength=\"200\">" + "<button type=\"button\" class=\"lbs-chat-send\" id=\"lbsChatSend\">\u064A\u0631\u0633\u0644</button>" + '</div>';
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
          showForm("\u0627\u0633\u062A\u0634\u0631 \u0639\u0628\u0631 \u062E\u062F\u0645\u0629 \u0627\u0644\u0639\u0645\u0644\u0627\u0621 \u0627\u0644\u062A\u0644\u0642\u0627\u0626\u064A\u0629 \u0639\u0644\u0649 \u0627\u0644\u0645\u0648\u0642\u0639 \u0627\u0644\u0631\u0633\u0645\u064A");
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
              showForm("\u0627\u0633\u062A\u0634\u0631 \u0639\u0628\u0631 \u062E\u062F\u0645\u0629 \u0627\u0644\u0639\u0645\u0644\u0627\u0621 \u0627\u0644\u062A\u0644\u0642\u0627\u0626\u064A\u0629 \u0639\u0644\u0649 \u0627\u0644\u0645\u0648\u0642\u0639 \u0627\u0644\u0631\u0633\u0645\u064A");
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
        formStatus.textContent = "\u064A\u0631\u062C\u0649 \u0645\u0644\u0621 \u0627\u0633\u0645\u0643 \u0648\u0647\u0627\u062A\u0641\u0643 \u0627\u0644\u0645\u062D\u0645\u0648\u0644 \u0623\u0648 \u0639\u0646\u0648\u0627\u0646 \u0627\u0644\u0628\u0631\u064A\u062F \u0627\u0644\u0625\u0644\u0643\u062A\u0631\u0648\u0646\u064A.";
        (name ? form.querySelector('[name="contact"]') : form.querySelector('[name="name"]')).focus();
        return;
      }
      submitBtn.disabled = true;
      submitBtn.textContent = "\u062A\u0642\u062F\u064A\u0645...";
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
          need: need || "\u0627\u0633\u062A\u0634\u0631 \u0639\u0628\u0631 \u062E\u062F\u0645\u0629 \u0627\u0644\u0639\u0645\u0644\u0627\u0621 \u0627\u0644\u062A\u0644\u0642\u0627\u0626\u064A\u0629 \u0639\u0644\u0649 \u0627\u0644\u0645\u0648\u0642\u0639 \u0627\u0644\u0631\u0633\u0645\u064A",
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
          if (!resp.ok || !data.ok) throw new Error(data.error || "\u0641\u0634\u0644 \u0627\u0644\u062A\u0642\u062F\u064A\u0645");
          return data;
        });
      }).then(function () {
        showBot("\u062A\u0645 \u0627\u0644\u0627\u0633\u062A\u0644\u0627\u0645\u060C \u0648\u0633\u0648\u0641 \u062A\u0642\u0648\u0645 \u0627\u0644\u0634\u0631\u0643\u0629 \u0628\u0627\u0644\u062A\u0648\u0627\u0635\u0644 \u0645\u0639\u0643 \u0623\u062B\u0646\u0627\u0621 \u0633\u0627\u0639\u0627\u062A \u0627\u0644\u0639\u0645\u0644. \u064A\u0645\u0643\u0646\u0643 \u0623\u064A\u0636\u064B\u0627 \u0627\u0644\u0627\u062A\u0635\u0627\u0644 \u0645\u0628\u0627\u0634\u0631\u0629\u064B \u0628\u0627\u0644\u0631\u0642\u0645 400-1515-400 \u0623\u0648 \u0625\u0631\u0633\u0627\u0644 \u0628\u0631\u064A\u062F \u0625\u0644\u0643\u062A\u0631\u0648\u0646\u064A \u0625\u0644\u0649 yulei010@163.com.");
        form.reset();
        formStatus.textContent = '';
        track('chat_lead_submit', {
          page: location.pathname,
          topic: lastTopic || 'chat'
        });
        setTimeout(function () {
          hideForm();
          showBot("\u0625\u0630\u0627 \u0643\u0627\u0646 \u0644\u062F\u064A\u0643 \u0623\u064A \u0623\u0633\u0626\u0644\u0629 \u0623\u062E\u0631\u0649\u060C \u0627\u0644\u0631\u062C\u0627\u0621 \u0627\u0644\u0636\u063A\u0637 \u0639\u0644\u0649 \u0627\u0644\u0632\u0631 \u0623\u062F\u0646\u0627\u0647.");
        }, 300);
      }).catch(function (err) {
        formStatus.textContent = "\u0641\u0634\u0644 \u0627\u0644\u0625\u0631\u0633\u0627\u0644\u060C \u064A\u0631\u062C\u0649 \u0627\u0644\u0645\u062D\u0627\u0648\u0644\u0629 \u0645\u0631\u0629 \u0623\u062E\u0631\u0649 \u0644\u0627\u062D\u0642\u064B\u0627\u060C \u0623\u0648 \u0627\u0644\u0627\u062A\u0635\u0627\u0644 \u0628\u0627\u0644\u0631\u0642\u0645 400-1515-400 \u0645\u0628\u0627\u0634\u0631\u0629.";
      }).then(function () {
        submitBtn.disabled = false;
        submitBtn.textContent = "\u064A\u0642\u062F\u0645 \u0625\u0644\u0649 \u0627\u0644\u0623\u0639\u0645\u0627\u0644";
      });
    });
    cancel.addEventListener('click', hideForm);
    showBot("\u0645\u0631\u062D\u0628\u064B\u0627\u060C \u0623\u0646\u0627 \u062E\u062F\u0645\u0629 \u0627\u0644\u0639\u0645\u0644\u0627\u0621 \u0627\u0644\u062A\u0644\u0642\u0627\u0626\u064A\u0629 OpenLBS. \u064A\u0645\u0643\u0646\u0643 \u0627\u0644\u0636\u063A\u0637 \u0639\u0644\u0649 \u0627\u0644\u0623\u0633\u0626\u0644\u0629 \u0627\u0644\u0634\u0627\u0626\u0639\u0629 \u0623\u062F\u0646\u0627\u0647\u060C \u0623\u0648 \u0625\u062F\u062E\u0627\u0644 \u0627\u0644\u0633\u0624\u0627\u0644 \u0645\u0628\u0627\u0634\u0631\u0629\u061B \u0633\u0623\u0642\u0648\u0645 \u0628\u062A\u0633\u062C\u064A\u0644 \u0627\u0644\u0623\u0633\u0626\u0644\u0629 \u0627\u0644\u0645\u0639\u0642\u062F\u0629 \u0648\u0625\u0631\u0633\u0627\u0644\u0647\u0627 \u0625\u0644\u0649 \u0631\u062C\u0627\u0644 \u0627\u0644\u0623\u0639\u0645\u0627\u0644.");
    if (!KB.quick.length) quickBox.classList.add('lbs-chat-hidden');
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);else boot();
})();