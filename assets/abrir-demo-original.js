(() => {
  'use strict';
  const params = new URLSearchParams(location.search);
  if (params.get('demo') !== 'graduacion-primaria-azul-y-oro' || params.has('preview') || params.has('modelo')) return;
  location.replace(new URL('../demos/graduacion-primaria-original/index.html', location.href));
})();
