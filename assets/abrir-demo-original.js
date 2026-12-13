(() => {
  'use strict';
  const params = new URLSearchParams(location.search);
  if (params.has('preview') || params.has('modelo')) return;
  const pages = new Map([
    ['graduacion-primaria-azul-y-oro', 'graduacion-primaria-original'],
    ['horizonte-celeste-graduacion', 'graduacion-primaria-celeste']
  ]);
  const page = pages.get(params.get('demo'));
  if (page) location.replace(new URL('../demos/' + page + '/', location.href));
})();
