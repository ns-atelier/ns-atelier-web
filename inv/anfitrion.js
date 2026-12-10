(() => {
  const estado = document.getElementById('estado');
  const code = location.hash.slice(1);
  if (!/^[A-Za-z0-9_-]{43}$/.test(code)) {
    estado.textContent = 'El enlace del anfitrión está incompleto.';
    return;
  }
  const bytes = atob(code.replace(/-/g, '+').replace(/_/g, '/') + '=');
  const secret = Array.from(bytes, byte => byte.charCodeAt(0).toString(16).padStart(2, '0')).join('');
  const url = new URL("https://script.google.com/macros/s/AKfycbwgoS7eicCYVUPE9qB3U9k9x0YZqXgbqJd72LedJ5nLv6mLM6OPsPHh5nWFjFaL5GUs/exec");
  url.searchParams.set('gestion', secret);
  location.replace(url.href);
})();
