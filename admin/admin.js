/* =============================================
   GUADALUPE'S ADMIN PANEL — JAVASCRIPT
   ============================================= */

const API = '';  // same origin

/* ---- Auth state ---- */
let authToken = localStorage.getItem('adminToken') || null;

/* ---- Selected files: [{ file, objectUrl, caption }] ---- */
let selectedFiles = [];
const MAX_FILES   = 20;
const MAX_BYTES   = 10 * 1024 * 1024;
const ALLOWED     = ['image/jpeg', 'image/png', 'image/gif', 'image/webp'];

/* ---- DOM refs ---- */
const loginScreen    = document.getElementById('loginScreen');
const dashboard      = document.getElementById('dashboard');
const loginForm      = document.getElementById('loginForm');
const loginError     = document.getElementById('loginError');
const loginBtn       = document.getElementById('loginBtn');
const passwordInput  = document.getElementById('passwordInput');
const logoutBtn      = document.getElementById('logoutBtn');
const uploadForm     = document.getElementById('uploadForm');
const uploadBtn      = document.getElementById('uploadBtn');
const uploadError    = document.getElementById('uploadError');
const fileInput      = document.getElementById('fileInput');
const dropZone       = document.getElementById('dropZone');
const browseBtn      = document.getElementById('browseBtn');
const previewGrid    = document.getElementById('previewGrid');
const photoGrid      = document.getElementById('photoGrid');
const gridLoading    = document.getElementById('gridLoading');
const emptyState     = document.getElementById('emptyState');
const photoCount     = document.getElementById('photoCount');
const lastUpload     = document.getElementById('lastUpload');
const toastContainer = document.getElementById('toastContainer');

/* =============================================
   INIT
   ============================================= */
authToken ? showDashboard() : showLogin();

/* =============================================
   AUTH
   ============================================= */
function showLogin() {
  loginScreen.style.display = '';
  dashboard.style.display   = 'none';
}

function showDashboard() {
  loginScreen.style.display = 'none';
  dashboard.style.display   = '';
  loadPhotos();
}

loginForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  loginError.textContent = '';
  const pw = passwordInput.value.trim();
  if (!pw) { loginError.textContent = 'Please enter the password.'; return; }

  loginBtn.textContent = 'Signing in…';
  loginBtn.disabled    = true;

  try {
    const res  = await fetch(`${API}/api/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ password: pw }),
    });
    const data = await res.json();
    if (!res.ok) { loginError.textContent = data.error || 'Login failed.'; return; }
    authToken = data.token;
    localStorage.setItem('adminToken', authToken);
    showDashboard();
  } catch {
    loginError.textContent = 'Could not reach the server. Is it running?';
  } finally {
    loginBtn.textContent = 'Sign In';
    loginBtn.disabled    = false;
  }
});

logoutBtn.addEventListener('click', async () => {
  try { await authFetch('/api/logout', { method: 'POST' }); } catch { /* ignore */ }
  authToken = null;
  localStorage.removeItem('adminToken');
  showLogin();
  passwordInput.value = '';
});

/* =============================================
   AUTHENTICATED FETCH
   ============================================= */
async function authFetch(url, options = {}) {
  const res = await fetch(`${API}${url}`, {
    ...options,
    headers: { ...(options.headers || {}), Authorization: `Bearer ${authToken}` },
  });
  if (res.status === 401) {
    authToken = null;
    localStorage.removeItem('adminToken');
    showLogin();
    throw new Error('Session expired.');
  }
  return res;
}

/* =============================================
   FILE SELECTION  (multi-file)
   ============================================= */
browseBtn.addEventListener('click', () => fileInput.click());

fileInput.addEventListener('change', () => {
  addFiles(Array.from(fileInput.files));
  fileInput.value = ''; // reset so same files can be re-added after removal
});

/* Drag & drop */
dropZone.addEventListener('dragover',  (e) => { e.preventDefault(); dropZone.classList.add('is-dragging'); });
dropZone.addEventListener('dragleave', ()  => dropZone.classList.remove('is-dragging'));
dropZone.addEventListener('dragend',   ()  => dropZone.classList.remove('is-dragging'));
dropZone.addEventListener('drop', (e) => {
  e.preventDefault();
  dropZone.classList.remove('is-dragging');
  addFiles(Array.from(e.dataTransfer.files));
});

function addFiles(files) {
  uploadError.textContent = '';
  const skipped = [];

  for (const file of files) {
    if (selectedFiles.length >= MAX_FILES) {
      skipped.push(`limit of ${MAX_FILES} reached`);
      break;
    }
    if (!ALLOWED.includes(file.type)) {
      skipped.push(`"${file.name}" is not a supported image type`);
      continue;
    }
    if (file.size > MAX_BYTES) {
      skipped.push(`"${file.name}" exceeds 10 MB`);
      continue;
    }
    // Avoid exact duplicates (same name + size)
    const duplicate = selectedFiles.some(s => s.file.name === file.name && s.file.size === file.size);
    if (duplicate) continue;

    selectedFiles.push({ file, objectUrl: URL.createObjectURL(file), caption: '' });
  }

  if (skipped.length) uploadError.textContent = 'Skipped: ' + skipped.join('; ') + '.';
  renderPreviews();
}

function removeFile(index) {
  URL.revokeObjectURL(selectedFiles[index].objectUrl);
  selectedFiles.splice(index, 1);
  renderPreviews();
}

/* =============================================
   RENDER PREVIEW GRID
   ============================================= */
function renderPreviews() {
  previewGrid.innerHTML = '';

  if (selectedFiles.length === 0) {
    previewGrid.style.display = 'none';
    uploadBtn.disabled        = true;
    uploadBtn.textContent     = 'Upload Photos';
    return;
  }

  previewGrid.style.display = '';

  selectedFiles.forEach((entry, i) => {
    const item = document.createElement('div');
    item.className = 'preview-item';
    item.innerHTML = `
      <div class="preview-item__thumb">
        <img src="${entry.objectUrl}" alt="Preview ${i + 1}" />
        <button type="button" class="preview-item__remove" title="Remove">✕</button>
      </div>
      <input
        class="preview-item__caption"
        type="text"
        maxlength="120"
        placeholder="Caption (optional)"
        value="${entry.caption}"
      />
    `;

    item.querySelector('.preview-item__remove').addEventListener('click', () => removeFile(i));
    item.querySelector('.preview-item__caption').addEventListener('input', (e) => {
      selectedFiles[i].caption = e.target.value;
    });

    previewGrid.appendChild(item);
  });

  const n = selectedFiles.length;
  uploadBtn.disabled    = false;
  uploadBtn.textContent = `Upload ${n} ${n === 1 ? 'Photo' : 'Photos'}`;
}

/* =============================================
   UPLOAD
   ============================================= */
uploadForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  if (selectedFiles.length === 0) { uploadError.textContent = 'Please select at least one photo.'; return; }

  uploadBtn.textContent = `Uploading ${selectedFiles.length} ${selectedFiles.length === 1 ? 'photo' : 'photos'}…`;
  uploadBtn.disabled    = true;
  uploadError.textContent = '';

  const formData = new FormData();
  selectedFiles.forEach(entry => {
    formData.append('photos', entry.file);
    formData.append('captions', entry.caption.trim());
  });

  try {
    const res  = await authFetch('/api/photos', { method: 'POST', body: formData });
    const data = await res.json();
    if (!res.ok) { uploadError.textContent = data.error || 'Upload failed.'; return; }

    const uploaded = Array.isArray(data) ? data : [data];
    showToast(`${uploaded.length} ${uploaded.length === 1 ? 'photo' : 'photos'} uploaded!`, 'success');

    // Clear selection
    selectedFiles.forEach(e => URL.revokeObjectURL(e.objectUrl));
    selectedFiles = [];
    renderPreviews();
    emptyState.style.display = 'none';

    // Prepend new cards
    uploaded.forEach(photo => {
      const card = buildCard(photo);
      photoGrid.insertBefore(card, photoGrid.firstChild);
    });

    // Refresh stats
    fetch(`${API}/api/photos`).then(r => r.json()).then(updateStats).catch(() => {});
  } catch (err) {
    if (err.message !== 'Session expired.') uploadError.textContent = 'Upload failed. Please try again.';
  } finally {
    const n = selectedFiles.length;
    uploadBtn.textContent = n ? `Upload ${n} ${n === 1 ? 'Photo' : 'Photos'}` : 'Upload Photos';
    uploadBtn.disabled    = selectedFiles.length === 0;
  }
});

/* =============================================
   LOAD PHOTOS
   ============================================= */
async function loadPhotos() {
  gridLoading.style.display = '';
  emptyState.style.display  = 'none';
  photoGrid.querySelectorAll('.photo-card').forEach(c => c.remove());

  try {
    const res    = await fetch(`${API}/api/photos`);
    const photos = await res.json();
    gridLoading.style.display = 'none';
    updateStats(photos);

    if (photos.length === 0) { emptyState.style.display = 'block'; return; }
    photos.forEach(photo => photoGrid.appendChild(buildCard(photo)));
  } catch {
    gridLoading.style.display = 'none';
    showToast('Could not load photos.', 'error');
  }
}

function updateStats(photos) {
  photoCount.textContent = photos.length;
  if (photos.length === 0) { lastUpload.textContent = 'Never'; return; }
  const d = new Date(photos[0].uploadedAt);
  lastUpload.textContent = d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
}

function buildCard(photo) {
  const card = document.createElement('div');
  card.className  = 'photo-card';
  card.dataset.id = photo.id;

  const d = new Date(photo.uploadedAt);
  const dateStr = d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });

  card.innerHTML = `
    <div class="photo-card__img-wrap">
      <img src="/uploads/${photo.filename}" alt="${photo.caption || 'Restaurant photo'}" loading="lazy" />
    </div>
    <div class="photo-card__body">
      <p class="photo-card__caption ${photo.caption ? '' : 'empty'}">${photo.caption || 'No caption'}</p>
      <p class="photo-card__date">Uploaded ${dateStr}</p>
    </div>
    <div class="photo-card__footer">
      <button class="delete-btn" data-id="${photo.id}">🗑 Delete</button>
    </div>
  `;

  card.querySelector('.delete-btn').addEventListener('click', () => deletePhoto(photo.id, card));
  return card;
}

/* =============================================
   DELETE PHOTO
   ============================================= */
async function deletePhoto(id, card) {
  if (!confirm('Delete this photo? This cannot be undone.')) return;

  const btn = card.querySelector('.delete-btn');
  btn.textContent = 'Deleting…';
  btn.disabled    = true;

  try {
    const res = await authFetch(`/api/photos/${id}`, { method: 'DELETE' });
    if (!res.ok) throw new Error();
    card.style.transition = 'opacity .3s, transform .3s';
    card.style.opacity    = '0';
    card.style.transform  = 'scale(.95)';
    card.addEventListener('transitionend', () => {
      card.remove();
      if (!photoGrid.querySelector('.photo-card')) emptyState.style.display = 'block';
      fetch(`${API}/api/photos`).then(r => r.json()).then(updateStats).catch(() => {});
    }, { once: true });
    showToast('Photo deleted.', 'success');
  } catch {
    btn.textContent = '🗑 Delete';
    btn.disabled    = false;
    showToast('Failed to delete photo.', 'error');
  }
}

/* =============================================
   TOAST NOTIFICATIONS
   ============================================= */
function showToast(message, type = 'success') {
  const toast = document.createElement('div');
  toast.className   = `toast toast--${type}`;
  toast.textContent = message;
  toastContainer.appendChild(toast);
  requestAnimationFrame(() => requestAnimationFrame(() => toast.classList.add('show')));
  setTimeout(() => {
    toast.classList.remove('show');
    toast.addEventListener('transitionend', () => toast.remove(), { once: true });
  }, 3500);
}
