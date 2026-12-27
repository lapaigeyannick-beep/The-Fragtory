const $ = selector => document.querySelector(selector);
let products = [];
let editing = null;

async function api(url, options = {}) {
  const headers = {...(options.headers || {})};
  if (options.body && !(options.body instanceof FormData)) headers['Content-Type'] = 'application/json';
  const response = await fetch(url, {...options, headers});
  let data = {};
  try { data = await response.json(); } catch {}
  if (!response.ok) throw new Error(data.error || `Request failed (${response.status})`);
  return data;
}
function message(element, text, error = false) {
  element.textContent = text;
  element.classList.toggle('error', error);
}
function esc(value) {
  return String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
}
function newId() { return crypto.randomUUID ? crypto.randomUUID() : `id-${Date.now()}-${Math.random().toString(16).slice(2)}`; }
async function checkSession() {
  try { const session = await api('/api/admin-session'); if (session.authenticated) showManager(); } catch {}
}
function showManager() {
  $('#loginPanel').hidden = true;
  $('#manager').hidden = false;
  loadProducts();
}
async function loadProducts() {
  try {
    products = await api('/api/products?admin=1');
    renderList();
    if (editing) {
      const product = products.find(item => item.id === editing);
      if (product) fillForm(product); else resetForm();
    }
  } catch (error) { message($('#saveMessage'), error.message, true); }
}
function renderList() {
  const element = $('#productList');
  element.innerHTML = products.length ? [...products].sort((a, b) => a.name.localeCompare(b.name, undefined, {sensitivity: 'base'})).map(product => {
    const stock = product.items.reduce((sum, item) => sum + Number(item.stock || 0), 0);
    return `<button type="button" data-id="${esc(product.id)}" class="${product.id === editing ? 'active' : ''}">${esc(product.name)}<small>${esc(product.category)} · ${product.mode === 'sizes' ? 'Per size' : 'WYSIWYG'} · ${stock} in stock${product.visible === false ? ' · Hidden' : ''}</small></button>`;
  }).join('') : '<p class="emptyList">No products yet. Add your first coral.</p>';
  element.querySelectorAll('button').forEach(button => button.onclick = () => {
    const product = products.find(item => item.id === button.dataset.id);
    if (!product) return;
    editing = product.id;
    fillForm(product);
    renderList();
  });
}
function resetForm() {
  editing = null;
  $('#productForm').reset();
  $('#productId').value = '';
  $('#visible').checked = true;
  $('#formTitle').textContent = 'New product';
  $('#deleteProduct').hidden = true;
  $('#itemsEditor').innerHTML = '';
  $('#mode').value = 'sizes';
  addItem({label:'Small'}); addItem({label:'Medium'}); addItem({label:'Large'});
  updateMode(); renderList(); message($('#saveMessage'), '');
}
function fillForm(product) {
  editing = product.id;
  $('#productId').value = product.id;
  $('#name').value = product.name;
  $('#category').value = product.category;
  $('#mode').value = product.mode;
  $('#description').value = product.description || '';
  $('#visible').checked = product.visible !== false;
  $('#formTitle').textContent = 'Edit product';
  $('#deleteProduct').hidden = false;
  $('#itemsEditor').innerHTML = '';
  product.items.forEach(addItem);
  updateMode(); message($('#saveMessage'), '');
}
function applyPreviewFraming(row) {
  const preview = row.querySelector('.itemPreview');
  preview.style.objectFit = row.querySelector('[data-k="imageFit"]').value;
  preview.style.objectPosition = row.querySelector('[data-k="imagePosition"]').value;
}
function addItem(item = {}) {
  const row = document.createElement('div');
  row.className = 'itemRow';
  row.dataset.id = item.id || '';
  row.dataset.gallery = JSON.stringify(item.images?.length ? item.images : (item.image ? [item.image] : []));
  row.innerHTML = `<div><label>Size / specimen</label><input data-k="label" required maxlength="80" value="${esc(item.label || '')}" placeholder="Small or WYSIWYG #1"></div><div><label>Price (€)</label><input data-k="price" type="number" min="0" max="100000" step="0.01" required value="${item.price ?? ''}" placeholder="7.50"></div><div><label>Stock</label><input data-k="stock" type="number" min="0" max="100000" step="1" required value="${item.stock ?? 0}"></div><div class="itemImageField"><label>Main photo URL / path</label><input data-k="image" maxlength="2048" value="${esc(item.image || item.images?.[0] || '')}" placeholder="Upload a photo below"><input data-k="file" type="file" accept="image/jpeg,image/png,image/webp,image/avif" class="imageUpload"><label>More photos of this same coral (select multiple)</label><input data-k="galleryFiles" type="file" accept="image/jpeg,image/png,image/webp,image/avif" multiple class="imageUpload"><div class="galleryStatus"></div><div class="photoGalleryEditor"></div><div class="framingControls"><div><label>Photo framing</label><select data-k="imageFit"><option value="cover">Fill frame (crop)</option><option value="contain">Show full photo</option></select></div><div><label>Focus position</label><select data-k="imagePosition"><option value="center">Center</option><option value="top">Top</option><option value="bottom">Bottom</option><option value="left">Left</option><option value="right">Right</option><option value="left top">Top left</option><option value="right top">Top right</option><option value="left bottom">Bottom left</option><option value="right bottom">Bottom right</option></select></div></div><img class="itemPreview" alt="Photo preview" ${item.image ? `src="${esc(item.image)}"` : 'hidden'}><small class="uploadStatus"></small></div><button type="button" class="itemRemove" title="Remove" aria-label="Remove size or specimen">×</button>`;
  row.querySelector('[data-k="imageFit"]').value = item.imageFit || 'cover';
  row.querySelector('[data-k="imagePosition"]').value = item.imagePosition || 'center';
  row.querySelectorAll('[data-k="imageFit"],[data-k="imagePosition"]').forEach(control => control.addEventListener('change', () => applyPreviewFraming(row)));
  applyPreviewFraming(row);
  row.querySelector('.itemRemove').onclick = () => row.remove();
  const imageInput = row.querySelector('[data-k="image"]');
  const preview = row.querySelector('.itemPreview');
  const galleryStatus = row.querySelector('.galleryStatus');
  const galleryInput = row.querySelector('[data-k="galleryFiles"]');
  const galleryEditor = row.querySelector('.photoGalleryEditor');
  const galleryUrls = () => {
    let saved = []; try { saved = JSON.parse(row.dataset.gallery || '[]'); } catch {}
    return [...new Set([imageInput.value.trim(), ...saved].filter(Boolean))];
  };
  const renderGallery = () => {
    const urls = galleryUrls();
    galleryEditor.innerHTML = '<small class="galleryHelp">Drag photos to reorder. The first photo is the main image.</small>' +
      urls.map((url,index) => `<div class="photoThumb" draggable="true" data-photo-index="${index}"><img src="${esc(url)}" alt="Coral photo ${index+1}"><button type="button" data-remove-photo="${index}" title="Remove this photo" aria-label="Remove photo ${index+1}">×</button></div>`).join('');
    galleryEditor.querySelectorAll('.photoThumb').forEach(thumb => {
      thumb.addEventListener('dragstart', event => {
        row.dataset.dragPhotoIndex = thumb.dataset.photoIndex;
        thumb.classList.add('is-dragging');
        if (event.dataTransfer) {
          event.dataTransfer.effectAllowed = 'move';
          event.dataTransfer.setData('text/plain', thumb.dataset.photoIndex);
        }
      });
      thumb.addEventListener('dragend', () => {
        delete row.dataset.dragPhotoIndex;
        galleryEditor.querySelectorAll('.photoThumb').forEach(item => item.classList.remove('is-dragging','drag-over'));
      });
      thumb.addEventListener('dragover', event => {
        event.preventDefault();
        if (event.dataTransfer) event.dataTransfer.dropEffect = 'move';
        thumb.classList.add('drag-over');
      });
      thumb.addEventListener('dragleave', () => thumb.classList.remove('drag-over'));
      thumb.addEventListener('drop', event => {
        event.preventDefault();
        thumb.classList.remove('drag-over');
        const from = Number(row.dataset.dragPhotoIndex ?? event.dataTransfer?.getData('text/plain'));
        const to = Number(thumb.dataset.photoIndex);
        const reordered = galleryUrls();
        if (!Number.isInteger(from) || from < 0 || from >= reordered.length || from === to) return;
        const [moved] = reordered.splice(from, 1);
        reordered.splice(to, 0, moved);
        imageInput.value = reordered[0] || '';
        row.dataset.gallery = JSON.stringify(reordered);
        if (reordered.length) { preview.src = reordered[0]; preview.hidden = false; }
        else { preview.removeAttribute('src'); preview.hidden = true; }
        galleryStatus.textContent = 'Photo order changed. Save the product to apply it.';
        renderGallery();
      });
    });
    galleryEditor.querySelectorAll('[data-remove-photo]').forEach(button => button.onclick = () => {
      const target = galleryUrls()[Number(button.dataset.removePhoto)];
      if (!target || !confirm('Remove this photo from the coral? Save the product to confirm the change.')) return;
      const remaining = galleryUrls().filter(url => url !== target);
      let removed = []; try { removed = JSON.parse(row.dataset.removedImages || '[]'); } catch {}
      if (!removed.includes(target)) removed.push(target);
      row.dataset.removedImages = JSON.stringify(removed);
      row.dataset.gallery = JSON.stringify(remaining);
      imageInput.value = remaining[0] || '';
      if (remaining.length) { preview.src = remaining[0]; preview.hidden = false; }
      else { preview.removeAttribute('src'); preview.hidden = true; }
      galleryStatus.textContent = 'Photo removed from this product. Save the product to apply the change.';
      renderGallery();
    });
  };
  row.dataset.removedImages = '[]';
  galleryInput.onchange = async event => {
    const files = [...event.target.files]; if (!files.length) return;
    galleryInput.disabled = true; galleryStatus.textContent = 'Uploading additional photos…';
    try {
      const urls = galleryUrls();
      for (const file of files) { const form = new FormData(); form.append('file', file); const result = await api('/api/upload', {method:'POST', body:form}); urls.push(result.url); }
      row.dataset.gallery = JSON.stringify([...new Set(urls)]);
      if (!imageInput.value.trim() && urls.length) { imageInput.value = urls[0]; preview.src = urls[0]; preview.hidden = false; }
      galleryStatus.textContent = `${galleryUrls().length} photo(s) linked to this coral.`;
      renderGallery();
    } catch (error) { galleryStatus.textContent = error.message; galleryStatus.classList.add('error'); }
    finally { galleryInput.disabled = false; galleryInput.value = ''; }
  };
  imageInput.addEventListener('change', () => {
    const url = imageInput.value.trim();
    if (url) { preview.src = url; preview.hidden = false; } else { preview.removeAttribute('src'); preview.hidden = true; }
    renderGallery();
  });
  row.querySelector('[data-k="file"]').onchange = async event => {
    const file = event.target.files[0];
    if (!file) return;
    const status = row.querySelector('.uploadStatus');
    const upload = row.querySelector('[data-k="file"]');
    upload.disabled = true; status.textContent = 'Uploading photo…';
    try {
      const form = new FormData(); form.append('file', file);
      const result = await api('/api/upload', {method:'POST', body:form});
      imageInput.value = result.url; preview.src = result.url; preview.hidden = false;
      row.dataset.gallery = JSON.stringify([...new Set([...galleryUrls(), result.url])]);
      status.textContent = 'Photo uploaded successfully';
      renderGallery();
    } catch (error) { status.textContent = error.message; status.classList.add('error'); }
    finally { upload.disabled = false; }
  };
  $('#itemsEditor').append(row);
  renderGallery();
}
function updateMode() {
  const wysiwyg = $('#mode').value === 'wysiwyg';
  $('#itemsTitle').textContent = wysiwyg ? 'Individual specimens' : 'Sizes and stock';
  $('#itemsHelp').textContent = wysiwyg ? 'Each exact coral gets its own photo, price and availability.' : 'Each size can have its own photo, price and stock.';
  $('#addItem').textContent = wysiwyg ? '＋ Add specimen' : '＋ Add size';
}
$('#mode').onchange = updateMode;
$('#addItem').onclick = () => addItem({label:$('#mode').value === 'wysiwyg' ? `Specimen ${$('#itemsEditor').children.length + 1}` : ''});
$('#newProduct').onclick = resetForm;
$('#loginForm').onsubmit = async event => {
  event.preventDefault(); message($('#loginMessage'), 'Signing in…');
  try { await api('/api/admin-login', {method:'POST', body:JSON.stringify({password:$('#adminPassword').value})}); showManager(); }
  catch (error) { message($('#loginMessage'), error.message, true); }
};
$('#logoutBtn').onclick = async () => {
  try { await api('/api/admin-logout', {method:'POST'}); location.reload(); }
  catch (error) { message($('#saveMessage'), error.message, true); }
};
$('#productForm').onsubmit = async event => {
  event.preventDefault();
  const rows = [...$('#itemsEditor').querySelectorAll('.itemRow')];
  if (!rows.length) { message($('#saveMessage'), 'Add at least one size or specimen.', true); return; }
  const items = rows.map(row => {
    const value = key => row.querySelector(`[data-k="${key}"]`).value;
    const images = [...new Set([value('image').trim(), ...JSON.parse(row.dataset.gallery || '[]')].filter(Boolean))];
    return {id:row.dataset.id || newId(), label:value('label').trim(), price:Number(value('price')), stock:Number(value('stock')), image:images[0] || value('image').trim(), images, imageFit:value('imageFit'), imagePosition:value('imagePosition')};
  });
  const product = {id:editing || newId(), name:$('#name').value.trim(), category:$('#category').value, mode:$('#mode').value, description:$('#description').value.trim(), visible:$('#visible').checked, items};
  const saveButton = $('#productForm').querySelector('[type="submit"]');
  saveButton.disabled = true; message($('#saveMessage'), 'Saving product…');
  try {
    await api('/api/products', {method:'POST', body:JSON.stringify(product)});
    const removedImages = rows.flatMap(row => { try { return JSON.parse(row.dataset.removedImages || '[]'); } catch { return []; } });
    let cleanupFailed = false;
    for (const url of [...new Set(removedImages)]) {
      try {
        const key = new URL(url, location.origin).searchParams.get('key');
        if (key) await api('/api/images?key=' + encodeURIComponent(key), {method:'DELETE'});
      } catch { cleanupFailed = true; }
    }
    editing = product.id;
    message($('#saveMessage'), cleanupFailed ? 'Product saved. A photo still used elsewhere could not be deleted.' : 'Product saved.');
    await loadProducts();
  } catch (error) { message($('#saveMessage'), error.message, true); }
  finally { saveButton.disabled = false; }
};
$('#deleteProduct').onclick = async () => {
  if (!editing || !confirm('Delete this product? This cannot be undone.')) return;
  try { await api(`/api/products?id=${encodeURIComponent(editing)}`, {method:'DELETE'}); resetForm(); await loadProducts(); }
  catch (error) { message($('#saveMessage'), error.message, true); }
};
checkSession();
resetForm();
