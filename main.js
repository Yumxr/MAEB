/* ═══════════════════════════════════════════════
   MIGUEL MAEB — PRODUCTOR AUDIOVISUAL
   main.js
═══════════════════════════════════════════════ */

const VIDEO_IDS = {
  card1:    '1HN3uCUW2k-utT_hDbVe3WtRft-PewyHE',
  card2:    '1M5AY-l3FeBT3mY_fRm2h7plZeTUDh2uK',
  card3:    '1tDBt7fSuKGr3Zdfff9OQuT89BZ8ff9M_',
  mosaic4:  '1kISjl-eDipA0H_whrsMA8MP3dUoT5LmC',
  mosaic5:  '1XJAedlmBYCO0jp6Hu3YORHj5CSQ4ReNg',
  mosaic6:  '1gsUz6abmB7wfo7AvC77oX1GAH0wTKlOX',
  mosaic7:  '1qr6ap9v6GAs0rKZR00I25JIN6V61H8P8',
  mosaic8:  '1Fuqce2EaOrBFzMbfbrEDLCakbN6wqK0r',
  mosaic9:  '1ANLOZTRPIUc5qNOwoa0RufYPvdK29BkI',
  mosaic10: '1qkfGiVN5JX5AcWWQQbv5E0hn_0qUq_OU',
};

function driveURL(id, muted) {
  return 'https://drive.google.com/file/d/' + id + '/preview?autoplay=1&mute=' + (muted ? 1 : 0);
}

const MUTED_SVG   = '<svg viewBox="0 0 24 24"><path d="M16.5 12c0-1.77-1.02-3.29-2.5-4.03v2.21l2.45 2.45c.03-.2.05-.41.05-.63zm2.5 0c0 .94-.2 1.82-.54 2.64l1.51 1.51C20.63 14.91 21 13.5 21 12c0-4.28-2.99-7.86-7-8.77v2.06c2.89.86 5 3.54 5 6.71zM4.27 3L3 4.27 7.73 9H3v6h4l5 5v-6.73l4.25 4.25c-.67.52-1.42.93-2.25 1.18v2.06c1.38-.31 2.63-.95 3.69-1.81L19.73 21 21 19.73l-9-9L4.27 3zM12 4L9.91 6.09 12 8.18V4z"/></svg>';
const UNMUTED_SVG = '<svg viewBox="0 0 24 24"><path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02zM14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77z"/></svg>';

const muteState = {};

function createBadge(key) {
  const btn = document.createElement('button');
  btn.className = 'mute-badge';
  btn.setAttribute('aria-label', 'Activar sonido');
  btn.innerHTML = MUTED_SVG + '<span>SIN SONIDO</span>';
  btn.addEventListener('click', function(e) {
    e.stopPropagation();
    var nowMuted = muteState[key] !== false;
    var newMuted = !nowMuted;
    muteState[key] = newMuted;
    var iframe = document.getElementById(key) || document.querySelector('[data-key="' + key + '"]');
    if (!iframe) return;
    iframe.src = driveURL(VIDEO_IDS[key], newMuted);
    if (newMuted) {
      btn.innerHTML = MUTED_SVG + '<span>SIN SONIDO</span>';
      btn.classList.remove('unmuted');
    } else {
      btn.innerHTML = UNMUTED_SVG + '<span>CON SONIDO</span>';
      btn.classList.add('unmuted');
    }
  });
  return btn;
}

function injectVideos() {
  var cards = [
    { iframeId: 'vid1', key: 'card1', phId: 'ph1' },
    { iframeId: 'vid2', key: 'card2', phId: 'ph2' },
    { iframeId: 'vid3', key: 'card3', phId: 'ph3' },
  ];
  cards.forEach(function(c) {
    var iframe = document.getElementById(c.iframeId);
    var ph = document.getElementById(c.phId);
    if (!iframe || !VIDEO_IDS[c.key]) return;
    muteState[c.key] = true;
    iframe.src = driveURL(VIDEO_IDS[c.key], true);
    iframe.setAttribute('data-key', c.key);
    if (ph) ph.classList.add('hidden');
    var wrap = iframe.closest('.video-frame-wrap');
    if (wrap) {
      var badge = createBadge(c.key);
      // Override iframe id to key for toggle lookup
      iframe.id = c.key;
      wrap.appendChild(badge);
    }
  });

  var mosaic = [
    { iframeId: 'mc4',  key: 'mosaic4'  },
    { iframeId: 'mc5',  key: 'mosaic5'  },
    { iframeId: 'mc6',  key: 'mosaic6'  },
    { iframeId: 'mc7',  key: 'mosaic7'  },
    { iframeId: 'mc8',  key: 'mosaic8'  },
    { iframeId: 'mc9',  key: 'mosaic9'  },
    { iframeId: 'mc10', key: 'mosaic10' },
  ];
  mosaic.forEach(function(m) {
    var iframe = document.getElementById(m.iframeId);
    if (!iframe || !VIDEO_IDS[m.key]) return;
    muteState[m.key] = true;
    iframe.src = driveURL(VIDEO_IDS[m.key], true);
    iframe.id = m.key;
    var wrap = iframe.closest('.mc-video-wrap');
    if (wrap) wrap.appendChild(createBadge(m.key));
  });
}

function initFAQ() {
  document.querySelectorAll('.faq-q').forEach(function(q) {
    q.addEventListener('click', function() {
      var item = q.parentElement;
      var isOpen = item.classList.contains('open');
      document.querySelectorAll('.faq-item').forEach(function(i) { i.classList.remove('open'); });
      if (!isOpen) item.classList.add('open');
    });
  });
}

function initScrollReveal() {
  var targets = document.querySelectorAll(
    '.benefit-card,.pain-item,.test-card,.service-item,.stat-item,.video-card,.mc'
  );
  var observer = new IntersectionObserver(function(entries) {
    entries.forEach(function(entry) {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });
  targets.forEach(function(el, i) {
    el.style.opacity = '0';
    el.style.transform = 'translateY(22px)';
    el.style.transition = 'opacity .5s ease ' + ((i % 6) * 0.07) + 's, transform .5s ease ' + ((i % 6) * 0.07) + 's';
    observer.observe(el);
  });
}

function initNav() {
  var nav = document.querySelector('nav');
  window.addEventListener('scroll', function() {
    if (window.scrollY > 60) {
      nav.style.backdropFilter = 'blur(14px)';
      nav.style.background = 'rgba(6,6,6,.9)';
    } else {
      nav.style.backdropFilter = 'none';
      nav.style.background = 'linear-gradient(to bottom,rgba(6,6,6,.92) 0%,transparent 100%)';
    }
  }, { passive: true });
}

function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(function(a) {
    a.addEventListener('click', function(e) {
      var target = document.querySelector(a.getAttribute('href'));
      if (target) { e.preventDefault(); target.scrollIntoView({ behavior: 'smooth' }); }
    });
  });
}

document.addEventListener('DOMContentLoaded', function() {
  injectVideos();
  initFAQ();
  initScrollReveal();
  initNav();
  initSmoothScroll();
});
