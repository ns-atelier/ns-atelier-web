(() => {
  if (window.parent === window || new URLSearchParams(location.search).get('atelierweb') !== '1') return;

  window.nsOpenCoverEditor = model => {
    document.querySelector('#cover-editor')?.remove();
    const selector = model === 'general' ? '.design-card[data-model-id]' : '.design-card[data-model-id="' + CSS.escape(model) + '"]';
    const card = document.querySelector(selector);
    const source = card?.querySelector('.design-media img');
    const dialog = document.createElement('dialog');
    dialog.id = 'cover-editor';
    dialog.innerHTML = `
      <form method="dialog">
        <button class="cover-editor-close" aria-label="Cerrar">×</button>
        <h2></h2>
        <div class="cover-editor-stage"><img alt="" draggable="false"></div>
        <p>Arrastra la portada o usa los deslizadores.</p>
        <label>Tamaño <input type="range" min="20" max="100"><output></output></label>
        <label>Horizontal <input type="range" min="0" max="100"><output></output></label>
        <label>Vertical <input type="range" min="0" max="100"><output></output></label>
        <div class="cover-editor-actions">
          <button type="button" data-center>Centrar</button>
          <button type="button" data-copy>Copiar ajuste</button>
        </div>
        <input aria-label="Ajuste de encuadre" readonly>
        <p role="status">Pega el ajuste en «Encuadre visual» y pulsa «Publicar cambios».</p>
      </form>`;
    const stage = dialog.querySelector('.cover-editor-stage');
    const image = stage.querySelector('img');
    const sliders = [...dialog.querySelectorAll('input[type=range]')];
    const output = dialog.querySelector('input[readonly]');
    const status = dialog.querySelector('[role=status]');
    dialog.querySelector('h2').textContent = model === 'general' ? 'Encuadre general' : (card?.dataset.modelName || 'Encuadre de portada');
    document.body.append(dialog);
    dialog.addEventListener('close', () => dialog.remove(), { once: true });
    if (!source) {
      stage.closest('form').querySelectorAll('label, input, [data-center], [data-copy]').forEach(node => node.hidden = true);
      stage.hidden = true;
      status.textContent = 'La portada aún no está disponible. Espera a que cargue el catálogo y vuelve a abrir el editor.';
      dialog.showModal();
      return;
    }
    image.src = source.currentSrc || source.getAttribute('src') || source.dataset.coverSrc;
    const aspectRatio = getComputedStyle(source.closest('.design-media')).aspectRatio;
    if (aspectRatio !== 'auto') stage.style.aspectRatio = aspectRatio;
    const style = getComputedStyle(document.body);
    ['size', 'x', 'y'].forEach((axis, index) => {
      const general = style.getPropertyValue('--cover-general-' + axis);
      const specific = style.getPropertyValue('--cover-' + model + '-' + axis);
      sliders[index].value = parseFloat(specific.includes('var(') ? general : (specific || general));
    });
    function render() {
      const [size, x, y] = sliders.map(input => Number(input.value));
      image.style.width = image.style.height = size + '%';
      image.style.left = x + '%';
      image.style.top = y + '%';
      image.style.transform = 'translate(-' + x + '%, -' + y + '%)';
      image.style.objectPosition = x + '% ' + y + '%';
      sliders.forEach(input => input.nextElementSibling.value = input.value + '%');
      output.value = [size, x, y].join(' / ');
    }
    sliders.forEach(input => input.addEventListener('input', render));
    dialog.querySelector('[data-center]').onclick = () => {
      sliders[1].value = sliders[2].value = 50;
      render();
    };
    dialog.querySelector('[data-copy]').onclick = async () => {
      try {
        await navigator.clipboard.writeText(output.value);
        status.textContent = 'Ajuste copiado. Cierra el editor, pégalo en «Encuadre visual» y publica.';
      } catch {
        output.focus();
        output.select();
        status.textContent = document.execCommand('copy')
          ? 'Ajuste copiado. Pégalo en «Encuadre visual» y publica.'
          : 'Copia el ajuste seleccionado y pégalo en «Encuadre visual».';
      }
    };
    let drag;
    stage.addEventListener('pointerdown', event => {
      if (event.target !== image || !event.isPrimary || event.button !== 0 || !image.naturalWidth) return;
      const bounds = stage.getBoundingClientRect();
      const size = Number(sliders[0].value) / 100;
      const ratio = image.naturalWidth / image.naturalHeight;
      const availableX = bounds.width - Math.min(bounds.width, bounds.height * ratio) * size;
      const availableY = bounds.height - Math.min(bounds.height, bounds.width / ratio) * size;
      drag = { x: event.clientX, y: event.clientY, horizontal: +sliders[1].value, vertical: +sliders[2].value, availableX, availableY };
      stage.setPointerCapture(event.pointerId);
    });
    stage.addEventListener('pointermove', event => {
      if (!drag || !stage.hasPointerCapture(event.pointerId)) return;
      sliders[1].value = drag.horizontal + (event.clientX - drag.x) * 100 / Math.max(1, drag.availableX);
      sliders[2].value = drag.vertical + (event.clientY - drag.y) * 100 / Math.max(1, drag.availableY);
      render();
    });
    stage.addEventListener('lostpointercapture', () => { drag = undefined; });
    render();
    dialog.showModal();
  };
})();
