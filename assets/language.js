(() => {
  const toggle = document.querySelector('.language-link');
  const dictionaryURL = new URL('english.json?v=editorial-3', document.currentScript.src);
  const originalLanguage = document.documentElement.lang;
  const original = new WeakMap();
  const attributes = ['aria-label', 'placeholder', 'alt', 'title'];
  let dictionary, english = false;
  function translate(value) {
    const key = value.trim();
    const label = dictionary[key] || key.replace(/^(\d+) modelos disponibles$/, '$1 designs available')
      .replace(/^(\d+) de (\d+) modelos$/, '$1 of $2 designs')
      .replace(/^Portada de /, 'Cover of ').replace(/^Ver demo de /, 'View demo of ').replace(/^Me interesa el diseño /, 'I am interested in the design ');
    return label === key ? value : value.replace(key, () => label);
  }
  window.atelierEnglish = value => dictionary ? translate(value) : value;
  function update(node, attr) {
    const value = attr ? node.getAttribute(attr) : node.data;
    if (!value) return;
    let record = original.get(node);
    const previous = record?.get(attr);
    const source = previous?.translated === value ? previous.source : value;
    const next = english ? translate(source) : source;
    if (value === next) return;
    if (!record) original.set(node, record = new Map());
    record.set(attr, {source, translated:next});
    if (attr) node.setAttribute(attr, next);
    else node.data = next;
  }
  function visit(node) {
    if (node.nodeType === 3) {
      if (!node.parentElement?.closest('script,style,textarea,.typed-output,.language-link')) update(node);
      return;
    }
    if (node.nodeType !== 1 || node.matches('script,style,textarea,.language-link,.typed-output')) return;
    if (node.matches('option:not([value])')) node.value = node.textContent.trim();
    for (const attr of attributes) update(node, attr);
    node.childNodes.forEach(visit);
  }
  const observer = new MutationObserver(records => {
    for (const record of records) {
      if (record.type === 'attributes') update(record.target, record.attributeName);
      else if (record.type === 'characterData') visit(record.target);
      else record.addedNodes.forEach(visit);
    }
  });
  async function switchLanguage(enable) {
    toggle.disabled = true;
    try {
      if (enable && !dictionary) {
        const response = await fetch(dictionaryURL);
        if (!response.ok) throw Error('Translation unavailable');
        dictionary = await response.json();
      }
      observer.disconnect();
      english = enable;
      visit(document.documentElement);
      document.documentElement.lang = english ? 'en' : originalLanguage;
      toggle.textContent = english ? 'ES' : 'EN';
      toggle.setAttribute('aria-label', english ? 'Switch to Spanish' : 'Cambiar a inglés');
      if (english) observer.observe(document.documentElement, {subtree:true, childList:true, characterData:true, attributes:true, attributeFilter:attributes});
      try { localStorage.setItem('atelier-language', english ? 'en' : 'es'); } catch {}
    } catch {
      toggle.title = 'No se pudo cargar la traducción. Vuelve a intentarlo.';
    } finally { toggle.disabled = false; }
  }
  toggle.addEventListener('click', () => switchLanguage(!english));
  try { if (localStorage.getItem('atelier-language') === 'en') switchLanguage(true); } catch {}
})();

