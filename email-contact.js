'use strict';
(() => {
  const controls = Array.from(document.querySelectorAll('.email-contact'));
  const choices = {
    gmail: 'https://mail.google.com/mail/?view=cm&fs=1&to=pozoinc%40gmail.com',
    outlook: 'https://outlook.live.com/mail/0/deeplink/compose?to=pozoinc%40gmail.com',
    outlookWork: 'https://outlook.office.com/mail/deeplink/compose?to=pozoinc%40gmail.com',
    yahoo: 'https://compose.mail.yahoo.com/?to=pozoinc%40gmail.com',
    default: 'mailto:pozoinc@gmail.com'
  };
  const setLink = (a, key) => {
    a.href = choices[key];
    if (key === 'default') a.removeAttribute('target');
    else a.target = '_blank';
    a.rel = 'noopener noreferrer';
  };
  let preferred = 'gmail';
  try {
    const saved = localStorage.getItem('pozo3d-email-provider');
    if (Object.prototype.hasOwnProperty.call(choices, saved)) preferred = saved;
  } catch (_) { /* Gmail remains available when storage is disabled. */ }
  const update = () => {
    document.querySelectorAll('[data-email-primary]').forEach(a => setLink(a, preferred));
  };
  update();
  controls.forEach(control => {
    const details = control.querySelector('details');
    const summary = details.querySelector('summary');
    const panel = details.querySelector('.email-provider-panel');
    const position = () => {
      if (!details.open) return;
      panel.style.left = '0px';
      const bounds = panel.getBoundingClientRect();
      const min = 12, max = window.innerWidth - 12;
      if (bounds.right > max) panel.style.left = (max - bounds.right) + 'px';
      else if (bounds.left < min) panel.style.left = (min - bounds.left) + 'px';
    };
    details.addEventListener('toggle', () => {
      if (details.open) {
        controls.forEach(other => {
          if (other !== control) other.querySelector('details').open = false;
        });
        position();
      }
    });
    window.addEventListener('resize', position, {passive:true});
    document.addEventListener('click', event => {
      if (details.open && !control.contains(event.target)) details.open = false;
    });
    control.addEventListener('keydown', event => {
      if (event.key === 'Escape' && details.open) {
        details.open = false;
        summary.focus();
      }
    });
    control.querySelectorAll('[data-email-provider]').forEach(a => {
      a.addEventListener('click', () => {
        const key = a.dataset.emailProvider;
        if (!Object.prototype.hasOwnProperty.call(choices, key)) return;
        preferred = key;
        try { localStorage.setItem('pozo3d-email-provider', key); } catch (_) {}
        update();
        details.open = false;
      });
    });
    const copy = control.querySelector('.email-copy');
    copy.hidden = false;
    copy.addEventListener('click', async () => {
      const address = 'pozoinc@gmail.com';
      try {
        await navigator.clipboard.writeText(address);
        copy.textContent = 'Address copied';
        setTimeout(() => { copy.textContent = 'Copy email address'; }, 2000);
      } catch (_) {
        // Some browsers deny clipboard access. Show the actual address so it can be copied manually.
        copy.textContent = address;
      }
    });
  });
})();
