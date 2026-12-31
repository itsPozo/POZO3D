'use strict';
(() => {
  const buttons = document.querySelectorAll('[data-copy-email]');
  if (!buttons.length) return;
  const status = document.createElement('div');
  status.className = 'email-copy-status';
  status.setAttribute('role', 'status');
  status.setAttribute('aria-live', 'polite');
  document.body.appendChild(status);

  // Clipboard API is preferred on the HTTPS site. Retain a legacy clipboard fallback
  // for browsers that do not expose it or deny access.
  function fallbackCopy(address) {
    const field = document.createElement('textarea');
    const focused = document.activeElement;
    field.value = address;
    field.readOnly = true;
    field.style.cssText = 'position:fixed;left:-9999px;top:0;opacity:0;';
    document.body.appendChild(field);
    try {
      field.focus({preventScroll: true});
      field.select();
      field.setSelectionRange(0, field.value.length);
      return Boolean(document.execCommand && document.execCommand('copy'));
    } catch (_) {
      return false;
    } finally {
      field.remove();
      if (focused && typeof focused.focus === 'function') {
        focused.focus({preventScroll: true});
      }
    }
  }

  buttons.forEach(button => {
    const originalLabel = button.textContent.trim();
    const originalAria = button.getAttribute('aria-label');
    const address = button.dataset.copyEmail;
    let resetTimer;
    let attempt = 0;
    button.addEventListener('click', async () => {
      const currentAttempt = ++attempt;
      clearTimeout(resetTimer);
      let copied = false;
      if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
        try {
          await navigator.clipboard.writeText(address);
          copied = true;
        } catch (_) { /* try the legacy clipboard path */ }
      }
      if (!copied) copied = fallbackCopy(address);
      if (currentAttempt !== attempt) return;
      if (copied) {
        button.textContent = 'Copied!';
        button.dataset.copied = 'true';
        button.setAttribute('aria-label', 'Email address copied: ' + address);
        status.textContent = 'Email address copied to clipboard: ' + address;
      } else {
        // Only shown if both clipboard methods fail. Never report a false success.
        button.textContent = address;
        button.setAttribute('aria-label', 'Copy this email address manually: ' + address);
        status.textContent = 'Clipboard not available. Copy ' + address + ' manually.';
        if (typeof window.prompt === 'function') window.prompt('Copy this email address:', address);
      }
      resetTimer = setTimeout(() => {
        button.textContent = originalLabel;
        button.removeAttribute('data-copied');
        if (originalAria) button.setAttribute('aria-label', originalAria);
        else button.removeAttribute('aria-label');
        status.textContent = '';
      }, copied ? 1800 : 5000);
    });
  });
})();
