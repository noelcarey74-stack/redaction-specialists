(() => {
  const eye = '<svg aria-hidden="true" focusable="false" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/></svg>';
  const hiddenEye = '<svg aria-hidden="true" focusable="false" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 3l18 18M10.6 5.1A12 12 0 0 1 12 5c6.5 0 10 7 10 7a17 17 0 0 1-3.2 4.1M6.3 6.3C3.5 8.5 2 12 2 12s3.5 7 10 7a10 10 0 0 0 4.1-.9M10 10a3 3 0 0 0 4 4"/></svg>';
  document.querySelectorAll('input[type="password"]').forEach(input => {
    if (input.closest('.password-control')) return;
    const wrap = document.createElement('div');
    wrap.className = 'password-control';
    input.parentNode.insertBefore(wrap, input);
    wrap.appendChild(input);
    const toggle = document.createElement('button');
    toggle.type = 'button';
    toggle.className = 'password-toggle';
    if (input.id) toggle.setAttribute('aria-controls', input.id);
    const setVisible = visible => {
      input.type = visible ? 'text' : 'password';
      toggle.setAttribute('aria-label', visible ? 'Hide password' : 'Show password');
      toggle.title = visible ? 'Hide password' : 'Show password';
      toggle.innerHTML = visible ? hiddenEye : eye;
    };
    setVisible(false);
    toggle.addEventListener('click', () => setVisible(input.type === 'password'));
    if (input.form) {
      input.form.addEventListener('submit', () => setVisible(false), true);
      input.form.addEventListener('reset', () => setVisible(false));
    }
    window.addEventListener('pagehide', () => setVisible(false));
    wrap.appendChild(toggle);
  });
})();
