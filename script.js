(() => {
  const prefersReducedMotion =
    window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Mobile navigation drawer
  const hamburger = document.getElementById('nav-hamburger');
  const drawer = document.getElementById('nav-drawer');
  const drawerLinks = document.querySelectorAll('.drawer-link');

  function setDrawerOpen(isOpen) {
    if (!hamburger || !drawer) return;
    hamburger.classList.toggle('open', isOpen);
    drawer.classList.toggle('open', isOpen);
    hamburger.setAttribute('aria-expanded', String(isOpen));
    drawer.setAttribute('aria-hidden', String(!isOpen));
    document.body.style.overflow = isOpen ? 'hidden' : '';
  }

  if (hamburger && drawer) {
    hamburger.addEventListener('click', () => {
      const next = !drawer.classList.contains('open');
      setDrawerOpen(next);
    });

    drawerLinks.forEach((link) => {
      link.addEventListener('click', () => setDrawerOpen(false));
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && drawer.classList.contains('open')) {
        setDrawerOpen(false);
        hamburger.focus();
      }
    });
  }

  // Hero focus rotator + matching terminal snippet
  const rotatorWord = document.getElementById('rotator-word');
  const terminalCmd = document.getElementById('terminal-cmd');
  const focusPairs = [
    {
      label: 'B2B lead generation',
      cmd: 'scrape --sources linkedin,bark,gmaps,threads'
    },
    {
      label: 'Discord & social sales',
      cmd: 'outreach --channels discord,facebook,email'
    },
    {
      label: 'AHK & Google scripting',
      cmd: 'automate --sheets sync-leads.gs --hotkey ahk'
    },
    {
      label: 'e-commerce Photoshop QA',
      cmd: 'photoshop-qa --batch product-catalog --verify'
    }
  ];

  if (rotatorWord && terminalCmd && !prefersReducedMotion) {
    let idx = 0;
    window.setInterval(() => {
      idx = (idx + 1) % focusPairs.length;
      rotatorWord.textContent = focusPairs[idx].label;
      terminalCmd.textContent = focusPairs[idx].cmd;
    }, 3200);
  }

  // Experience track filter pills
  const filterBtns = document.querySelectorAll('.filter-btn');
  const expItems = document.querySelectorAll('.exp-item');

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const filter = btn.getAttribute('data-filter') || 'all';
      filterBtns.forEach((b) => b.classList.toggle('active', b === btn));

      expItems.forEach((item) => {
        const track = item.getAttribute('data-track');
        const show = filter === 'all' || track === filter;
        item.classList.toggle('is-hidden', !show);
      });
    });
  });

  // Active nav highlight on scroll (single active link at a time)
  const navLinks = Array.from(document.querySelectorAll('.nav-links a'));
  const sections = Array.from(document.querySelectorAll('main section[id]'));

  function updateActiveNav() {
    if (!sections.length || !navLinks.length) return;
    const triggerY = window.innerHeight * 0.35;
    let activeId = sections[0].id;

    for (const sec of sections) {
      if (sec.getBoundingClientRect().top <= triggerY) {
        activeId = sec.id;
      }
    }

    if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 40) {
      activeId = sections[sections.length - 1].id;
    }

    navLinks.forEach((link) => {
      link.classList.toggle('active', link.getAttribute('href') === `#${activeId}`);
    });
  }

  if (sections.length && navLinks.length) {
    window.addEventListener('scroll', updateActiveNav, { passive: true });
    updateActiveNav();
  }

  // Copy contact details
  const copyButtons = document.querySelectorAll('.copy-btn');
  const copyFeedback = document.getElementById('copy-feedback');
  let clearFeedbackTimer = null;

  copyButtons.forEach((btn) => {
    btn.addEventListener('click', async () => {
      const value = btn.getAttribute('data-copy');
      if (!value) return;

      try {
        await navigator.clipboard.writeText(value);
      } catch {
        const temp = document.createElement('textarea');
        temp.value = value;
        temp.setAttribute('readonly', '');
        temp.style.position = 'absolute';
        temp.style.left = '-9999px';
        document.body.appendChild(temp);
        temp.select();
        document.execCommand('copy');
        document.body.removeChild(temp);
      }

      if (copyFeedback) {
        copyFeedback.textContent = `Copied ${value} to clipboard.`;
        if (clearFeedbackTimer) window.clearTimeout(clearFeedbackTimer);
        clearFeedbackTimer = window.setTimeout(() => {
          copyFeedback.textContent = '';
        }, 2800);
      }
    });
  });

  // Print / Save PDF triggers
  const printButtons = [
    document.getElementById('print-resume-btn'),
    document.getElementById('drawer-print-btn')
  ];
  printButtons.forEach((btn) => {
    if (!btn) return;
    btn.addEventListener('click', () => {
      setDrawerOpen(false);
      window.print();
    });
  });

  // Interview Me section (hosted iframe embed, hosted PHP API, or local preview fallback)
  const interviewSection = document.getElementById('interview');
  const interviewContainer = document.getElementById('interview-container');
  const embedUrl = interviewSection ? (interviewSection.getAttribute('data-embed-url') || '').trim() : '';
  const apiUrl = (
    (interviewSection ? interviewSection.getAttribute('data-api-url') : '') ||
    document.body.getAttribute('data-api-url') ||
    'https://flawless-moccasin-newt-80.hostingersite.com/interview/api.php'
  ).trim();

  // Persistent visitor ID for Discord event alerts & live voice requests
  let visitorId = '';
  try {
    visitorId = localStorage.getItem('uzair_visitor_id') || '';
    if (!visitorId) {
      visitorId =
        window.crypto && typeof window.crypto.randomUUID === 'function'
          ? 'v_' + window.crypto.randomUUID().replace(/-/g, '').slice(0, 16)
          : 'v_' + Date.now().toString(36) + Math.random().toString(36).slice(2, 10);
      localStorage.setItem('uzair_visitor_id', visitorId);
    }
  } catch {
    visitorId = 'v_' + Date.now().toString(36);
  }

  function getClientInfo() {
    const ua = navigator.userAgent || '';
    let browser = 'Unknown';
    let m;
    if ((m = ua.match(/Edg\/([\d.]+)/))) browser = 'Edge ' + m[1].split('.')[0];
    else if ((m = ua.match(/OPR\/([\d.]+)/))) browser = 'Opera ' + m[1].split('.')[0];
    else if ((m = ua.match(/Chrome\/([\d.]+)/))) browser = 'Chrome ' + m[1].split('.')[0];
    else if ((m = ua.match(/Firefox\/([\d.]+)/))) browser = 'Firefox ' + m[1].split('.')[0];
    else if (/Safari/i.test(ua) && (m = ua.match(/Version\/([\d.]+)/))) browser = 'Safari ' + m[1].split('.')[0];

    let os = 'Unknown OS';
    if (/Windows/i.test(ua)) os = 'Windows';
    else if (/Android/i.test(ua)) os = 'Android';
    else if (/iPhone|iPad|iPod/i.test(ua)) os = 'iOS';
    else if (/Mac OS X|Macintosh/i.test(ua)) os = 'macOS';
    else if (/Linux/i.test(ua)) os = 'Linux';

    let device = 'Desktop';
    if (/iPad|Tablet/i.test(ua)) device = 'Tablet';
    else if (/Mobi|Android|iPhone/i.test(ua)) device = 'Mobile';

    let timezone = '';
    try {
      timezone = Intl.DateTimeFormat().resolvedOptions().timeZone || '';
    } catch {}

    return {
      screen: window.screen ? `${window.screen.width}x${window.screen.height}` : '',
      viewport: `${window.innerWidth}x${window.innerHeight}`,
      browser,
      os,
      device,
      timezone,
      language: navigator.language || ''
    };
  }

  function sendTrackEvent(eventType, extra) {
    if (!apiUrl) return;
    const payload = JSON.stringify(
      Object.assign(
        {
          action: 'track_event',
          eventType,
          visitorId,
          page: window.location.pathname || '/',
          referrer: document.referrer || ''
        },
        getClientInfo(),
        extra || {}
      )
    );
    fetch(apiUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain;charset=UTF-8' },
      body: payload,
      keepalive: true
    }).catch(() => {
      if (navigator.sendBeacon) {
        navigator.sendBeacon(apiUrl, payload);
      }
    });
  }

  // Notify Discord once when a new visitor opens the resume website
  try {
    if (!sessionStorage.getItem('uzair_visit_logged')) {
      sessionStorage.setItem('uzair_visit_logged', '1');
      sendTrackEvent('visit');
    }
  } catch {
    sendTrackEvent('visit');
  }

  // Notify Discord when a visitor clicks any link or button
  document.addEventListener(
    'click',
    (e) => {
      const target = e.target && e.target.closest ? e.target.closest('a, button') : null;
      if (!target || target.closest('#uzair-voice-dock')) return;
      const tag = target.tagName.toLowerCase();
      const label = (
        target.getAttribute('aria-label') ||
        target.getAttribute('title') ||
        target.textContent ||
        ''
      )
        .replace(/\s+/g, ' ')
        .trim()
        .slice(0, 100);
      const href = tag === 'a' ? target.getAttribute('href') || '' : '';
      sendTrackEvent('click', { tag, label: label || 'Button/Link', href });
    },
    true
  );

  if (interviewSection && interviewContainer && embedUrl) {
    const iframe = document.createElement('iframe');
    const sep = embedUrl.includes('?') ? '&' : '?';
    iframe.src = `${embedUrl}${sep}vid=${encodeURIComponent(visitorId)}`;
    iframe.title = 'Interview Uzair Hashmani (AI Assistant)';
    iframe.className = 'interview-iframe';
    iframe.loading = 'lazy';
    interviewContainer.innerHTML = '';
    interviewContainer.appendChild(iframe);

    let lastIframeHeight = 0;
    window.addEventListener('message', (event) => {
      if (event.data && event.data.type === 'uzair-interview-resize' && typeof event.data.height === 'number') {
        const clamped = Math.min(780, Math.max(360, Math.ceil(event.data.height)));
        if (Math.abs(clamped - lastIframeHeight) > 2) {
          lastIframeHeight = clamped;
          iframe.style.height = `${clamped}px`;
        }
      }
    });
  } else {
    const chatForm = document.getElementById('interview-form');
    const chatInput = document.getElementById('interview-input');
    const chatSend = document.getElementById('interview-send');
    const chatMessages = document.getElementById('interview-messages');
    const chatStatus = document.getElementById('interview-status');
    const visitorNameInput = document.getElementById('interview-visitor-name');
    const visitorEmailInput = document.getElementById('interview-visitor-email');
    const promptChips = document.querySelectorAll('#interview .prompt-chip');

    const sessionId =
      window.crypto && typeof window.crypto.randomUUID === 'function'
        ? window.crypto.randomUUID()
        : `${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
    const history = [];

    if (chatStatus && apiUrl) {
      chatStatus.textContent = 'Live AI Interviewer';
    }

    function renderMessageText(container, text) {
      const tokenRegex = /(\[([^\]]+)\]\((https?:\/\/[^\s)]+|mailto:[^\s)]+)\))|(https?:\/\/[^\s<>()]+)|([a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,})|(\+92[\s-]?\d{3}[\s-]?\d{7})|(\*\*([^*]+)\*\*)/g;
      let lastIndex = 0;
      let match;

      while ((match = tokenRegex.exec(text)) !== null) {
        if (match.index > lastIndex) {
          container.appendChild(document.createTextNode(text.slice(lastIndex, match.index)));
        }
        if (match[1]) {
          const a = document.createElement('a');
          a.className = 'chat-link';
          a.href = match[3];
          a.textContent = match[2];
          if (/^https?:/i.test(match[3])) {
            a.target = '_blank';
            a.rel = 'noopener noreferrer';
          }
          container.appendChild(a);
        } else if (match[4]) {
          let url = match[4];
          let trailing = '';
          while (/[.,!?;:]$/.test(url)) {
            trailing = url.slice(-1) + trailing;
            url = url.slice(0, -1);
          }
          const a = document.createElement('a');
          a.className = 'chat-link';
          a.href = url;
          a.textContent = url;
          a.target = '_blank';
          a.rel = 'noopener noreferrer';
          container.appendChild(a);
          if (trailing) container.appendChild(document.createTextNode(trailing));
        } else if (match[5]) {
          const a = document.createElement('a');
          a.className = 'chat-link';
          a.href = 'mailto:' + match[5];
          a.textContent = match[5];
          container.appendChild(a);
        } else if (match[6]) {
          const a = document.createElement('a');
          a.className = 'chat-link';
          a.href = 'tel:' + match[6].replace(/[\s-]+/g, '');
          a.textContent = match[6];
          container.appendChild(a);
        } else if (match[7]) {
          const strong = document.createElement('strong');
          strong.textContent = match[8];
          container.appendChild(strong);
        }
        lastIndex = tokenRegex.lastIndex;
      }

      if (lastIndex < text.length) {
        container.appendChild(document.createTextNode(text.slice(lastIndex)));
      }
    }

    function appendChatMessage(role, text) {
      if (!chatMessages) return;
      const box = document.createElement('div');
      box.className = `chat-msg ${role === 'user' ? 'chat-msg-user' : 'chat-msg-bot'}`;

      const label = document.createElement('span');
      label.className = 'chat-role';
      label.textContent = role === 'user' ? 'You' : 'Uzair AI';

      const body = document.createElement('div');
      renderMessageText(body, String(text || ''));

      box.appendChild(label);
      box.appendChild(body);
      chatMessages.appendChild(box);
      chatMessages.scrollTop = chatMessages.scrollHeight;
    }

    function getPreviewAnswer(q) {
      const lower = q.toLowerCase();
      if (lower.includes('platform') || (lower.includes('scrap') && (lower.includes('where') || lower.includes('which') || lower.includes('site')))) {
        return 'I scrape leads from Bark, Facebook, Threads, LinkedIn, Thumbtack, Upwork, Google Maps, and various freelancing platforms.';
      }
      if (lower.includes('per day') || lower.includes('how many') || lower.includes('daily') || lower.includes('volume')) {
        return 'On average, I can scrape around 20 low-competition leads per day. I can scrape more than that, but higher-volume leads tend to be high-competition leads who rarely pick up phone calls and respond mainly via email. To target them effectively, a strong email marketing and outreach strategy using tools like Instantly and GoHighLevel (GHL) works much better.';
      }
      if (lower.includes('salary') || lower.includes('pay') || lower.includes('compensation') || lower.includes('100k') || lower.includes('leave')) {
        return 'Expected salary is very subjective and depends on how far your office is, my situation at the time of hiring, and the benefits offered. Because I am a cancer patient, I need 1 to 2 leaves every month, so paid leaves or a remote/hybrid opportunity would be greatly appreciated. Considering my experience, around 100k would be great, though I am open to a lower salary and can confirm after reviewing the commute or remote setup, leave policy, and overall package together.';
      }
      if (lower.includes('skill') || lower.includes('tool')) {
        return 'My core toolkit includes Photoshop, Google Scripting, AHK Scripting, Google Sheets, Social Media Management, Basic Website SEO, YouTube SEO, Windows Troubleshooting, Microsoft Office, and Vibe Coding — along with outreach experience across LinkedIn, Facebook, Threads, Bark, Google Maps, Discord, and freelancing platforms.';
      }
      if (lower.includes('learn') || lower.includes('blog') || lower.includes('vibe') || lower.includes('seo')) {
        return 'I am currently learning vibe coding and building web apps, while developing my SEO portfolio and working on a personal news blog to learn SEO in greater depth.';
      }
      if (lower.includes('experience') || lower.includes('work') || lower.includes('discord') || lower.includes('sales') || lower.includes('background')) {
        return 'I started in IT Support at Onegolf TV (2018–2019), worked for nearly three years as an e-commerce Photoshop Editor & QA specialist at Centric Source (and later Fiztech Global), and spent 2 to 3+ years in Business Development and Lead Generation at Nashpati Digital, Raftech Solution (Discord sales), Orbixcode, Skyfit International, and Rise High Tech.';
      }
      if (lower.includes('remote') || lower.includes('hybrid') || lower.includes('location') || lower.includes('karachi')) {
        return 'I am based in Karachi, Pakistan. As a cancer patient, I would sincerely appreciate a remote or hybrid work setup while remaining committed to delivering reliable, high-impact results.';
      }
      if (lower.includes('when') || lower.includes('interview') || lower.includes('schedule') || lower.includes('calendar') || lower.includes('book') || lower.includes('time') || lower.includes('available')) {
        return 'I am available for interviews daily from 3:00 PM to 12:00 AM (PKT). To confirm an in-person interview right here in chat, please share your company name, the interviewer name, contact phone/WhatsApp number, office address, Google Maps link, and preferred date and time — or use the scheduler below the chat.';
      }
      return 'Preview mode is active locally. Once you upload interview-host/ to your PHP hosting and connect its URL to #interview, Gemini will answer any custom question live and email chat transcripts to uzairhashmani1@gmail.com. You can also reach me directly at uzairhashmani1@gmail.com or +92 344 2065895.';
    }

    async function submitInterviewQuestion(rawQuestion) {
      const q = rawQuestion.trim();
      if (!q || !chatSend || chatSend.disabled) return;

      appendChatMessage('user', q);
      if (chatInput) chatInput.value = '';
      chatSend.disabled = true;
      chatSend.textContent = '...';

      if (!apiUrl) {
        const previewReply = getPreviewAnswer(q);
        window.setTimeout(() => {
          appendChatMessage('model', previewReply);
          chatSend.disabled = false;
          chatSend.textContent = 'Ask';
        }, 250);
        return;
      }

      if (chatStatus) chatStatus.textContent = 'Thinking...';
      try {
        const res = await fetch(apiUrl, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            action: 'chat',
            sessionId,
            visitorId,
            question: q,
            history,
            visitorName: visitorNameInput ? visitorNameInput.value.trim() : '',
            visitorEmail: visitorEmailInput ? visitorEmailInput.value.trim() : ''
          })
        });

        const data = await res.json();
        if (!res.ok || !data.ok) {
          throw new Error(data.error || 'Request failed');
        }
        history.push({ role: 'user', text: q });
        history.push({ role: 'model', text: data.answer });
        appendChatMessage('model', data.answer);
        if (chatStatus) chatStatus.textContent = data.emailLogged ? 'Logged to Uzair' : 'Live AI Interviewer';
      } catch (err) {
        appendChatMessage('model', err.message || 'Could not reach the server. Please email uzairhashmani1@gmail.com.');
        if (chatStatus) chatStatus.textContent = 'Connection Error';
      } finally {
        chatSend.disabled = false;
        chatSend.textContent = 'Ask';
      }
    }

    if (chatForm && chatInput) {
      chatForm.addEventListener('submit', (e) => {
        e.preventDefault();
        submitInterviewQuestion(chatInput.value);
      });
    }

    promptChips.forEach((chip) => {
      chip.addEventListener('click', () => {
        submitInterviewQuestion(chip.textContent || '');
      });
    });
  }

  // In-person interview scheduler (below chat on interview.html)
  const schedulerForm = document.getElementById('scheduler-form');
  const schedDateInput = document.getElementById('sched-date');
  const schedSlotsContainer = document.getElementById('sched-slots');
  const schedTimeInput = document.getElementById('sched-time');
  const schedFeedback = document.getElementById('scheduler-feedback');
  const schedSubmitBtn = document.getElementById('sched-submit-btn');

  if (schedulerForm && schedDateInput && schedSlotsContainer && schedTimeInput) {
    const today = new Date();
    const yyyy = today.getFullYear();
    const mm = String(today.getMonth() + 1).padStart(2, '0');
    const dd = String(today.getDate()).padStart(2, '0');
    const todayStr = `${yyyy}-${mm}-${dd}`;
    schedDateInput.min = todayStr;
    schedDateInput.value = todayStr;

    const fallbackSlots = [
      '3:00 PM', '3:30 PM', '4:00 PM', '4:30 PM',
      '5:00 PM', '5:30 PM', '6:00 PM', '6:30 PM',
      '7:00 PM', '7:30 PM', '8:00 PM', '8:30 PM',
      '9:00 PM', '9:30 PM', '10:00 PM', '10:30 PM',
      '11:00 PM', '11:30 PM'
    ].map((t) => ({ time: t, available: true }));

    function setSchedFeedback(msg, type) {
      if (!schedFeedback) return;
      schedFeedback.textContent = msg;
      schedFeedback.className = 'scheduler-feedback' + (type ? ` ${type}` : '');
    }

    function renderSlots(slots, blockedReason) {
      schedSlotsContainer.innerHTML = '';
      schedTimeInput.value = '';

      if (blockedReason) {
        const msg = document.createElement('span');
        msg.className = 'slot-loading';
        msg.textContent = blockedReason;
        schedSlotsContainer.appendChild(msg);
        return;
      }

      if (!slots || slots.length === 0) {
        const msg = document.createElement('span');
        msg.className = 'slot-loading';
        msg.textContent = 'No slots available on this date.';
        schedSlotsContainer.appendChild(msg);
        return;
      }

      slots.forEach((slot) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'slot-btn';
        btn.textContent = slot.time;
        btn.disabled = !slot.available;
        btn.setAttribute('aria-pressed', 'false');
        btn.addEventListener('click', () => {
          schedSlotsContainer.querySelectorAll('.slot-btn').forEach((b) => {
            b.classList.remove('selected');
            b.setAttribute('aria-pressed', 'false');
          });
          btn.classList.add('selected');
          btn.setAttribute('aria-pressed', 'true');
          schedTimeInput.value = slot.time;
          setSchedFeedback('', '');
        });
        schedSlotsContainer.appendChild(btn);
      });
    }

    async function loadSlotsForDate(dateStr) {
      if (!apiUrl) {
        renderSlots(fallbackSlots);
        return;
      }
      schedSlotsContainer.innerHTML = '<span class="slot-loading">Loading available slots...</span>';
      try {
        const sep = apiUrl.includes('?') ? '&' : '?';
        const res = await fetch(`${apiUrl}${sep}action=scheduler_info&date=${encodeURIComponent(dateStr)}`);
        const data = await res.json();
        if (!res.ok || !data.ok) {
          throw new Error(data.error || 'Could not load slots');
        }
        if (data.blocked) {
          renderSlots([], data.reason || 'Unavailable on selected date. Please pick another date.');
        } else {
          renderSlots(data.slots || fallbackSlots);
        }
      } catch (_err) {
        renderSlots(fallbackSlots);
      }
    }

    schedDateInput.addEventListener('change', () => {
      if (schedDateInput.value) {
        loadSlotsForDate(schedDateInput.value);
      }
    });
    loadSlotsForDate(todayStr);

    schedulerForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      if (!schedTimeInput.value) {
        setSchedFeedback('Please select a preferred time slot.', 'is-error');
        return;
      }

      const payload = {
        action: 'schedule_interview',
        visitorId,
        date: schedDateInput.value.trim(),
        time: schedTimeInput.value.trim(),
        companyName: (document.getElementById('sched-company')?.value || '').trim(),
        interviewerName: (document.getElementById('sched-interviewer')?.value || '').trim(),
        phone: (document.getElementById('sched-phone')?.value || '').trim(),
        address: (document.getElementById('sched-address')?.value || '').trim(),
        mapsLink: (document.getElementById('sched-maps')?.value || '').trim(),
        email: (document.getElementById('sched-email')?.value || '').trim(),
        notes: (document.getElementById('sched-notes')?.value || '').trim()
      };

      if (!payload.companyName || !payload.interviewerName || !payload.phone || !payload.address) {
        setSchedFeedback('Please fill in company name, interviewer name, phone, and office address.', 'is-error');
        return;
      }

      if (!apiUrl) {
        setSchedFeedback(`Preview confirmed for ${payload.date} at ${payload.time}. Connect live PHP API on Hostinger to save.`, 'is-success');
        return;
      }

      if (schedSubmitBtn) {
        schedSubmitBtn.disabled = true;
        schedSubmitBtn.textContent = 'Scheduling...';
      }
      setSchedFeedback('Submitting your interview request...', '');

      try {
        // Use text/plain simple CORS request so Hostinger preflight never blocks form submission
        const res = await fetch(apiUrl, {
          method: 'POST',
          headers: { 'Content-Type': 'text/plain;charset=UTF-8' },
          body: JSON.stringify(payload)
        });
        const data = await res.json();
        if (!res.ok || !data.ok) {
          throw new Error(data.error || 'Could not schedule interview');
        }
        setSchedFeedback(
          data.message || `In-person interview scheduled for ${payload.date} at ${payload.time}. Details emailed to Uzair Hashmani.`,
          'is-success'
        );
        schedulerForm.reset();
        schedDateInput.value = payload.date;
        loadSlotsForDate(payload.date);
      } catch (err) {
        const msg = err && /fetch/i.test(err.message || '')
          ? 'Could not reach the Hostinger backend. Please make sure the updated interview-host/ files are uploaded to your hosting.'
          : (err.message || 'Could not schedule interview.');
        setSchedFeedback(msg, 'is-error');
      } finally {
        if (schedSubmitBtn) {
          schedSubmitBtn.disabled = false;
          schedSubmitBtn.textContent = 'Schedule In-Person Interview';
        }
      }
    });
  }

  // Floating Live Audio & Voice Reply Dock (polls for admin live audio & voice requests)
  if (apiUrl) {
    const dock = document.createElement('div');
    dock.id = 'uzair-voice-dock';
    dock.className = 'voice-dock';
    dock.hidden = true;
    dock.innerHTML =
      '<div class="voice-dock-head">' +
      '<span class="voice-dock-title" id="voice-dock-title">Live Voice Request</span>' +
      '<button type="button" class="voice-dock-close" id="voice-dock-close" aria-label="Close">&times;</button>' +
      '</div>' +
      '<p class="voice-dock-msg" id="voice-dock-msg"></p>' +
      '<audio class="voice-dock-audio" id="voice-dock-audio" controls hidden></audio>' +
      '<div class="voice-dock-actions" id="voice-dock-actions">' +
      '<button type="button" class="btn btn-primary btn-sm" id="voice-accept-btn">Accept &amp; Record Voice</button>' +
      '<button type="button" class="btn btn-outline btn-sm" id="voice-decline-btn">Decline</button>' +
      '</div>' +
      '<div class="voice-dock-status" id="voice-dock-status"></div>';
    document.body.appendChild(dock);

    const dockTitle = document.getElementById('voice-dock-title');
    const dockMsg = document.getElementById('voice-dock-msg');
    const dockAudio = document.getElementById('voice-dock-audio');
    const dockClose = document.getElementById('voice-dock-close');
    const acceptBtn = document.getElementById('voice-accept-btn');
    const declineBtn = document.getElementById('voice-decline-btn');
    const dockStatus = document.getElementById('voice-dock-status');

    let recorder = null;
    let recStream = null;
    let chunks = [];
    let recSeconds = 0;
    let recTimer = null;
    let audioUnlocked = false;
    let pendingPlayFn = null;
    let sharedAudioCtx = null;
    let lastUnlockTry = 0;

    let activeStreamId = '';
    let activeStreamLastSeq = 0;
    let activeStreamTimer = null;
    let nextPlayTime = 0;
    let bufferedPcmChunks = [];
    let activeStreamAskReply = false;

    const SILENT_WAV =
      'data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA';

    function ensureAudioContext() {
      try {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (AudioCtx && !sharedAudioCtx) {
          sharedAudioCtx = new AudioCtx();
        }
      } catch { /* ignore */ }
      return sharedAudioCtx;
    }

    function schedulePcmChunk(b64, sampleRate) {
      const ctx = ensureAudioContext();
      if (!ctx) return;
      if (ctx.state === 'suspended') {
        bufferedPcmChunks.push({ b64, sampleRate });
        if (bufferedPcmChunks.length > 20) bufferedPcmChunks.shift();
        if (dockStatus) {
          dockStatus.textContent = 'Live voice ready — click or scroll anywhere to play audio.';
        }
        return;
      }
      try {
        const bin = atob(b64);
        const bytes = new Uint8Array(bin.length);
        for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
        const int16 = new Int16Array(bytes.buffer, bytes.byteOffset, Math.floor(bytes.byteLength / 2));
        if (int16.length === 0) return;

        const floatArr = new Float32Array(int16.length);
        for (let i = 0; i < int16.length; i++) {
          floatArr[i] = int16[i] / 0x8000;
        }
        const buf = ctx.createBuffer(1, floatArr.length, sampleRate || 16000);
        buf.getChannelData(0).set(floatArr);

        const srcNode = ctx.createBufferSource();
        srcNode.buffer = buf;
        srcNode.connect(ctx.destination);

        const startAt = Math.max(ctx.currentTime + 0.04, nextPlayTime);
        srcNode.start(startAt);
        nextPlayTime = startAt + buf.duration;
        audioUnlocked = true;
        if (dockStatus && activeStreamId) {
          dockStatus.textContent = 'LIVE — Playing voice from Uzair Hashmani...';
        }
      } catch { /* ignore decode edge case */ }
    }

    function drainBufferedPcm() {
      if (!sharedAudioCtx || sharedAudioCtx.state !== 'running' || bufferedPcmChunks.length === 0) return;
      const items = bufferedPcmChunks.splice(0, bufferedPcmChunks.length);
      nextPlayTime = sharedAudioCtx.currentTime + 0.04;
      items.forEach((item) => schedulePcmChunk(item.b64, item.sampleRate));
    }

    function unlockAudioOnGesture() {
      if (audioUnlocked && !pendingPlayFn && bufferedPcmChunks.length === 0) return;
      const now = Date.now();
      if (now - lastUnlockTry < 100) return;
      lastUnlockTry = now;

      const ctx = ensureAudioContext();
      if (ctx && ctx.state === 'suspended') {
        ctx
          .resume()
          .then(() => {
            audioUnlocked = true;
            drainBufferedPcm();
          })
          .catch(() => {});
      } else if (ctx && ctx.state === 'running') {
        drainBufferedPcm();
      }

      if (pendingPlayFn) {
        const fn = pendingPlayFn;
        pendingPlayFn = null;
        fn();
        return;
      }

      if (dockAudio && dock.hidden) {
        dockAudio.muted = true;
        dockAudio.src = SILENT_WAV;
        dockAudio
          .play()
          .then(() => {
            dockAudio.pause();
            dockAudio.muted = false;
            audioUnlocked = true;
          })
          .catch(() => {
            dockAudio.muted = false;
          });
      }
    }

    ['pointerdown', 'mousedown', 'touchstart', 'touchend', 'keydown', 'click', 'wheel', 'scroll'].forEach((evt) => {
      document.addEventListener(evt, unlockAudioOnGesture, { capture: true, passive: true });
    });

    function attemptDockPlay(statusWhenPlaying) {
      if (!dockAudio) return;
      dockAudio.hidden = false;
      dockAudio.muted = false;
      dockAudio.autoplay = true;
      const p = dockAudio.play();
      if (p && typeof p.then === 'function') {
        p.then(() => {
          audioUnlocked = true;
          pendingPlayFn = null;
          if (dockStatus && statusWhenPlaying) {
            dockStatus.textContent = statusWhenPlaying;
          }
        }).catch(() => {
          pendingPlayFn = () => attemptDockPlay(statusWhenPlaying);
          if (dockStatus) {
            dockStatus.textContent = 'Live audio ready — click or scroll anywhere on this page to play.';
          }
        });
      }
    }

    function playIncomingAudio(src) {
      if (!dockAudio) return;
      dockAudio.srcObject = null;
      dockAudio.src = src;
      dockAudio.load();
      attemptDockPlay('Playing voice message from Uzair Hashmani...');
    }

    function stopLiveStreamPull() {
      if (activeStreamTimer) {
        window.clearInterval(activeStreamTimer);
        activeStreamTimer = null;
      }
      activeStreamId = '';
      activeStreamLastSeq = 0;
      nextPlayTime = 0;
      bufferedPcmChunks = [];
    }

    function startLiveStreamPull(cmd) {
      stopLiveStreamPull();
      stopStream();
      resetDockButtons();
      activeStreamId = cmd.streamId || '';
      activeStreamLastSeq = 0;
      activeStreamAskReply = Boolean(cmd.askReply);
      const streamSr = cmd.sampleRate || 16000;

      dock.hidden = false;
      if (dockTitle) dockTitle.textContent = 'LIVE Voice — Uzair Hashmani';
      if (dockMsg) {
        dockMsg.textContent = activeStreamAskReply
          ? 'Uzair Hashmani is speaking to you live. You can also send a voice reply anytime.'
          : 'Uzair Hashmani is speaking to you live.';
      }
      if (dockAudio) {
        dockAudio.hidden = true;
        dockAudio.removeAttribute('src');
      }
      if (acceptBtn) {
        acceptBtn.style.display = activeStreamAskReply ? 'inline-flex' : 'none';
        acceptBtn.textContent = 'Record Voice Reply';
      }
      if (declineBtn) {
        declineBtn.style.display = 'inline-flex';
        declineBtn.textContent = activeStreamAskReply ? 'No Thanks' : 'Close';
      }
      if (dockStatus) dockStatus.textContent = 'Receiving live audio stream...';

      const ctx = ensureAudioContext();
      if (ctx && ctx.state === 'suspended') {
        ctx.resume().catch(() => {});
      }

      const sep = apiUrl.includes('?') ? '&' : '?';
      async function pullChunks() {
        if (!activeStreamId) return;
        try {
          const url = `${apiUrl}${sep}action=live_pull&streamId=${encodeURIComponent(activeStreamId)}&afterSeq=${activeStreamLastSeq}`;
          const res = await fetch(url, { cache: 'no-store' });
          const data = await res.json();
          if (!data || !data.ok) return;
          const chunksList = Array.isArray(data.chunks) ? data.chunks : [];
          chunksList.forEach((c) => {
            if (typeof c.seq === 'number' && c.seq > activeStreamLastSeq && c.b64) {
              activeStreamLastSeq = c.seq;
              schedulePcmChunk(c.b64, data.sampleRate || streamSr);
            }
          });
          if (data.status === 'ended') {
            stopLiveStreamPull();
            if (dockStatus) dockStatus.textContent = 'Live voice stream ended by Uzair.';
          }
        } catch { /* ignore transient poll failure */ }
      }

      pullChunks();
      activeStreamTimer = window.setInterval(pullChunks, 420);
    }

    function sendVoiceResponse(statusVal) {
      fetch(apiUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'text/plain;charset=UTF-8' },
        body: JSON.stringify({
          action: 'voice_response',
          visitorId,
          status: statusVal,
          page: window.location.pathname || '/'
        })
      }).catch(() => {});
    }

    function stopStream() {
      if (recTimer) {
        window.clearInterval(recTimer);
        recTimer = null;
      }
      if (recStream) {
        recStream.getTracks().forEach((t) => t.stop());
        recStream = null;
      }
    }

    function resetDockButtons() {
      if (acceptBtn) {
        acceptBtn.disabled = false;
        acceptBtn.textContent = 'Record Voice Reply';
      }
      if (declineBtn) {
        declineBtn.style.display = 'inline-flex';
        declineBtn.textContent = 'Decline';
      }
    }

    function handleVoiceCommand(cmd) {
      if (!cmd || !cmd.type) return;
      if (cmd.type === 'live_stream_start' && cmd.streamId) {
        startLiveStreamPull(cmd);
        return;
      }
      if (cmd.type === 'live_stream_end') {
        stopLiveStreamPull();
        if (dockStatus) dockStatus.textContent = 'Live audio stream ended.';
        return;
      }

      stopLiveStreamPull();
      stopStream();
      resetDockButtons();
      dock.hidden = false;
      if (dockStatus) dockStatus.textContent = '';

      if (cmd.type === 'admin_audio' && cmd.audioId) {
        const sep = apiUrl.includes('?') ? '&' : '?';
        const src = `${apiUrl}${sep}action=audio&id=${encodeURIComponent(cmd.audioId)}`;
        if (dockTitle) dockTitle.textContent = 'Live Audio from Uzair Hashmani';
        if (dockMsg) {
          dockMsg.textContent =
            (cmd.caption || 'Uzair sent you a live voice message.') +
            (cmd.askReply ? ' Would you like to reply with a live voice message?' : '');
        }
        playIncomingAudio(src);
        if (acceptBtn) acceptBtn.style.display = cmd.askReply === false ? 'none' : 'inline-flex';
        if (declineBtn) declineBtn.textContent = 'No Thanks';
      } else if (cmd.type === 'voice_request') {
        if (dockTitle) dockTitle.textContent = 'Live Voice Request from Uzair';
        if (dockMsg) {
          dockMsg.textContent =
            cmd.prompt || 'Uzair Hashmani would like to ask if you would like to send a live voice reply.';
        }
        if (dockAudio) {
          dockAudio.hidden = true;
          dockAudio.removeAttribute('src');
        }
        if (acceptBtn) {
          acceptBtn.style.display = 'inline-flex';
          acceptBtn.textContent = 'Accept & Record Voice';
        }
        if (declineBtn) declineBtn.textContent = 'Decline';
      }
    }

    if (dockClose) {
      dockClose.addEventListener('click', () => {
        if (recorder && recorder.state === 'recording') recorder.stop();
        stopStream();
        stopLiveStreamPull();
        dock.hidden = true;
      });
    }

    if (declineBtn) {
      declineBtn.addEventListener('click', () => {
        if (recorder && recorder.state === 'recording') recorder.stop();
        stopStream();
        const wasStream = Boolean(activeStreamId);
        stopLiveStreamPull();
        if (!wasStream) sendVoiceResponse('declined');
        dock.hidden = true;
      });
    }

    function pickRecorderMimeType() {
      if (typeof MediaRecorder === 'undefined' || typeof MediaRecorder.isTypeSupported !== 'function') {
        return '';
      }
      const candidates = [
        'audio/webm;codecs=opus',
        'audio/webm',
        'audio/ogg;codecs=opus',
        'audio/ogg',
        'audio/mp4',
        'audio/mpeg'
      ];
      for (const c of candidates) {
        try {
          if (MediaRecorder.isTypeSupported(c)) return c;
        } catch {}
      }
      return '';
    }

    function extForAudioMime(mime) {
      const m = String(mime || '').toLowerCase();
      if (m.includes('mp4') || m.includes('m4a') || m.includes('aac')) return 'mp4';
      if (m.includes('ogg')) return 'ogg';
      if (m.includes('wav')) return 'wav';
      if (m.includes('mpeg') || m.includes('mp3')) return 'mp3';
      return 'webm';
    }

    if (acceptBtn) {
      acceptBtn.addEventListener('click', async () => {
        if (recorder && recorder.state === 'recording') {
          recorder.stop();
          return;
        }
        if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
          if (dockStatus) dockStatus.textContent = 'Microphone requires an HTTPS connection.';
          return;
        }
        try {
          recStream = await navigator.mediaDevices.getUserMedia({ audio: true });
          chunks = [];
          recSeconds = 0;
          sendVoiceResponse('accepted');

          const preferredMime = pickRecorderMimeType();
          recorder = preferredMime
            ? new MediaRecorder(recStream, { mimeType: preferredMime })
            : new MediaRecorder(recStream);
          recorder.ondataavailable = (e) => {
            if (e.data && e.data.size > 0) chunks.push(e.data);
          };
          recorder.onstop = async () => {
            stopStream();
            const chunkType = (chunks.find((c) => c && c.type) || {}).type || '';
            const actualMime = recorder.mimeType || chunkType || preferredMime || 'audio/webm';
            const blob = new Blob(chunks, { type: actualMime });
            if (blob.size <= 0) {
              resetDockButtons();
              return;
            }
            acceptBtn.disabled = true;
            acceptBtn.textContent = 'Sending...';
            if (dockStatus) dockStatus.textContent = 'Uploading your voice message to Uzair...';
            try {
              const fd = new FormData();
              const ext = extForAudioMime(actualMime);
              fd.append('action', 'upload_audio');
              fd.append('visitorId', visitorId);
              fd.append('page', window.location.pathname || '/');
              fd.append('audio', blob, `visitor-voice.${ext}`);
              const res = await fetch(apiUrl, { method: 'POST', body: fd });
              const data = await res.json();
              if (!res.ok || !data.ok) throw new Error(data.error || 'Upload failed');
              if (dockStatus) dockStatus.textContent = 'Live voice sent to Uzair Hashmani!';
              acceptBtn.textContent = 'Record Another';
              acceptBtn.disabled = false;
              if (declineBtn) declineBtn.textContent = 'Close';
            } catch (err) {
              if (dockStatus) dockStatus.textContent = err.message || 'Could not send voice recording.';
              resetDockButtons();
            }
          };

          recorder.start(250);
          acceptBtn.textContent = 'Stop & Send Voice';
          if (declineBtn) declineBtn.style.display = 'none';
          if (dockStatus) dockStatus.textContent = 'Recording: 0s (click Stop & Send Voice when ready)';
          recTimer = window.setInterval(() => {
            recSeconds += 1;
            if (dockStatus) dockStatus.textContent = `Recording: ${recSeconds}s (click Stop & Send Voice when ready)`;
          }, 1000);
        } catch (_err) {
          if (dockStatus) dockStatus.textContent = 'Microphone permission denied.';
        }
      });
    }

    async function pollVisitorCommands() {
      if (document.visibilityState === 'hidden') return;
      try {
        const sep = apiUrl.includes('?') ? '&' : '?';
        const url = `${apiUrl}${sep}action=visitor_poll&visitorId=${encodeURIComponent(visitorId)}&page=${encodeURIComponent(window.location.pathname || '/')}`;
        const res = await fetch(url, { cache: 'no-store' });
        const data = await res.json();
        if (data && data.ok && Array.isArray(data.commands) && data.commands.length > 0) {
          handleVoiceCommand(data.commands[data.commands.length - 1]);
        }
      } catch { /* ignore background poll failure */ }
    }

    pollVisitorCommands();
    window.setInterval(pollVisitorCommands, 2500);
  }
})();
