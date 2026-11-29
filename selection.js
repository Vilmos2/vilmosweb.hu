// =========================================================
// DASHBOARD TAB NAVIGATION (dashboard.html)
// =========================================================
function mutasd(tabId, elem) {
  document.querySelectorAll('.tab-tartalom').forEach(section => {
    section.classList.remove('aktiv');
  });

  const targetSection = document.getElementById(tabId);
  if (targetSection) {
    targetSection.classList.add('aktiv');
    sessionStorage.setItem('vilmosweb_active_tab', tabId);
  }

  document.querySelectorAll('.nav-link').forEach(link => {
    link.classList.remove('aktiv-link');
  });

  if (elem) {
    elem.classList.add('aktiv-link');
  } else {
    const matchingLink = document.querySelector(`.nav-link[data-tab="${tabId}"]`);
    if (matchingLink) matchingLink.classList.add('aktiv-link');
  }
}

// =========================================================
// WORKSPACE LOCK / UNLOCK
// =========================================================
const WORKSPACE_PASSWORD = "owner";

function feloldas(event) {
  if (event) event.preventDefault();
  const passInput = document.getElementById('workspace-pass');
  const errorMsg = document.getElementById('lock-error');
  const lockScreen = document.getElementById('workspace-lock');
  const workspaceContent = document.getElementById('workspace-content');

  if (!passInput || !lockScreen || !workspaceContent) return false;

  if (passInput.value === WORKSPACE_PASSWORD) {
    lockScreen.style.display = 'none';
    workspaceContent.style.display = 'flex';
    sessionStorage.setItem('vilmosweb_workspace_unlocked', 'true');
    if (errorMsg) errorMsg.textContent = '';
    passInput.value = '';
  } else {
    if (errorMsg) errorMsg.textContent = 'Hibás jelszó! Próbáld újra.';
  }
  return false;
}

function zarolas() {
  const lockScreen = document.getElementById('workspace-lock');
  const workspaceContent = document.getElementById('workspace-content');

  sessionStorage.removeItem('vilmosweb_workspace_unlocked');
  if (workspaceContent) workspaceContent.style.display = 'none';
  if (lockScreen) lockScreen.style.display = 'flex';
}

// =========================================================
// BLOG ADMIN & POST CREATION
// =========================================================
function blogFeloldas(event) {
  if (event) event.preventDefault();
  const passInput = document.getElementById('blog-pass');
  const errorMsg = document.getElementById('blog-lock-error');
  const blogLock = document.getElementById('blog-lock');
  const blogEditor = document.getElementById('blog-editor');

  if (!passInput || !blogLock || !blogEditor) return false;

  if (passInput.value === WORKSPACE_PASSWORD) {
    blogLock.style.display = 'none';
    blogEditor.style.display = 'flex';
    if (errorMsg) errorMsg.textContent = '';
    passInput.value = '';
  } else {
    if (errorMsg) errorMsg.textContent = 'Hibás admin jelszó!';
  }
  return false;
}

function blogZarolas() {
  const blogLock = document.getElementById('blog-lock');
  const blogEditor = document.getElementById('blog-editor');

  if (blogEditor) blogEditor.style.display = 'none';
  if (blogLock) blogLock.style.display = 'block';
}

function ujBlogUzenet(event) {
  if (event) event.preventDefault();
  const titleInput = document.getElementById('blog-title');
  const msgInput = document.getElementById('blog-message');
  const feed = document.getElementById('blog-feed');

  if (!titleInput || !msgInput || !feed) return false;

  const title = titleInput.value.trim();
  const message = msgInput.value.trim();
  if (!title || !message) return false;

  const today = new Date();
  const dateStr = `${today.getFullYear()}. ${String(today.getMonth() + 1).padStart(2, '0')}. ${String(today.getDate()).padStart(2, '0')}.`;

  const postDiv = document.createElement('div');
  postDiv.className = 'glass-card blog-post';
  postDiv.innerHTML = `
    <div class="post-meta">
      <h3></h3>
      <span>${dateStr}</span>
    </div>
    <p></p>
  `;
  postDiv.querySelector('h3').textContent = title;
  postDiv.querySelector('p').textContent = message;

  feed.prepend(postDiv);

  const savedPosts = JSON.parse(localStorage.getItem('vilmosweb_blog_posts') || '[]');
  savedPosts.unshift({ title, message, date: dateStr });
  localStorage.setItem('vilmosweb_blog_posts', JSON.stringify(savedPosts));

  titleInput.value = '';
  msgInput.value = '';
  return false;
}

// =========================================================
// WORKSPACE TOOLS (Password Gen, Color Picker, PX->REM)
// =========================================================
function jelszoGeneralas() {
  const output = document.getElementById('gen-output');
  if (!output) return;

  const chars = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*()_+";
  let password = "";
  for (let i = 0; i < 16; i++) {
    password += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  output.value = password;
}

function jelszoMasolas() {
  const output = document.getElementById('gen-output');
  if (output && output.value && output.value !== "Kattints a gombra") {
    navigator.clipboard.writeText(output.value);
  }
}

function szinFrissites(hexValue) {
  const colorHex = document.getElementById('color-hex');
  if (colorHex) colorHex.value = hexValue.toUpperCase();
}

function szinMasolas() {
  const hexInput = document.getElementById('color-hex');
  if (hexInput) navigator.clipboard.writeText(hexInput.value);
}

function pxToRem() {
  const pxInput = document.getElementById('px-input');
  const remOutput = document.getElementById('rem-output');
  if (!pxInput || !remOutput) return;

  const px = parseFloat(pxInput.value);
  remOutput.value = !isNaN(px) ? (px / 16) + "rem" : "0rem";
}

function remMasolas() {
  const remOutput = document.getElementById('rem-output');
  if (remOutput) navigator.clipboard.writeText(remOutput.value);
}

// =========================================================
// DASHBOARD INITIALIZATION
// =========================================================
window.addEventListener('DOMContentLoaded', () => {
  // 0. Show logged-in user badge in navbar & link Admin to admin.html
  const userBadge = document.getElementById('logged-user-badge');
  if (userBadge) {
    const currentUser = sessionStorage.getItem('vilmosweb_current_user') || 'Vendég';
    if (currentUser.toLowerCase() === 'admin') {
      userBadge.innerHTML = `<span style="filter: sepia(1) saturate(5) hue-rotate(5deg) brightness(1.15);">👤</span> Admin`;
      userBadge.style.color = '#fde047';
      userBadge.style.cursor = 'pointer';
      userBadge.title = 'Admin Network Control Panel megnyitása';
      userBadge.onclick = () => {
        window.location.href = 'admin.html';
      };
    } else {
      userBadge.textContent = `👤 ${currentUser}`;
      userBadge.style.cursor = 'default';
    }
  }

  // 1. Notes Auto-Save Init
  const notesArea = document.getElementById('workspace-notes');
  const saveStatus = document.getElementById('save-status');
  let saveTimeout;

  if (notesArea) {
    const savedNotes = localStorage.getItem('vilmosweb_notes');
    if (savedNotes) {
      notesArea.value = savedNotes;
    }

    notesArea.addEventListener('input', () => {
      if (saveStatus) saveStatus.textContent = 'Mentés...';
      clearTimeout(saveTimeout);
      saveTimeout = setTimeout(() => {
        localStorage.setItem('vilmosweb_notes', notesArea.value);
        if (saveStatus) saveStatus.textContent = 'Mentve';
      }, 400);
    });
  }

  // 2. Load saved blog posts
  const feed = document.getElementById('blog-feed');
  if (feed) {
    const savedPosts = JSON.parse(localStorage.getItem('vilmosweb_blog_posts') || '[]');
    savedPosts.reverse().forEach(post => {
      const postDiv = document.createElement('div');
      postDiv.className = 'glass-card blog-post';
      postDiv.innerHTML = `
        <div class="post-meta">
          <h3></h3>
          <span>${post.date}</span>
        </div>
        <p></p>
      `;
      postDiv.querySelector('h3').textContent = post.title;
      postDiv.querySelector('p').textContent = post.message;
      feed.prepend(postDiv);
    });
  }

  // 3. Restore active dashboard tab & unlocked workspace state
  const savedTab = sessionStorage.getItem('vilmosweb_active_tab');
  if (savedTab && document.getElementById(savedTab)) {
    mutasd(savedTab);
  }

  if (sessionStorage.getItem('vilmosweb_workspace_unlocked') === 'true') {
    const lockScreen = document.getElementById('workspace-lock');
    const workspaceContent = document.getElementById('workspace-content');
    if (lockScreen && workspaceContent) {
      lockScreen.style.display = 'none';
      workspaceContent.style.display = 'flex';
    }
  }
});

// =========================================================
// CONTACT FORM HANDLER
// =========================================================
function uzenetKuldes(event) {
  if (event) event.preventDefault();
  const name = document.getElementById('contact-name');
  const email = document.getElementById('contact-email');
  const message = document.getElementById('contact-message');
  const status = document.getElementById('contact-status');

  if (!name || !email || !message) return false;

  if (status) {
    status.textContent = `Köszönöm, ${name.value.trim()}! Az üzenetedet rögzítettük.`;
  }

  name.value = '';
  email.value = '';
  message.value = '';
  return false;
}

// =========================================================
// TOOL 5: GLASSMORPHISM CSS GENERATOR
// =========================================================
function glassFrissites() {
  const blurInput = document.getElementById('glass-blur');
  const alphaInput = document.getElementById('glass-alpha');
  const blurVal = document.getElementById('glass-blur-val');
  const alphaVal = document.getElementById('glass-alpha-val');
  const output = document.getElementById('glass-output');

  if (!blurInput || !alphaInput || !output) return;

  const blur = blurInput.value;
  const alpha = parseFloat(alphaInput.value).toFixed(2);

  if (blurVal) blurVal.textContent = `${blur}px`;
  if (alphaVal) alphaVal.textContent = alpha;

  output.value = `backdrop-filter: blur(${blur}px); background: rgba(255, 255, 255, ${alpha});`;
}

function glassMasolas() {
  const output = document.getElementById('glass-output');
  if (output) navigator.clipboard.writeText(output.value);
}

// =========================================================
// TOOL 6: CHARACTER & WORD COUNTER
// =========================================================
function szovegSzamolas() {
  const input = document.getElementById('counter-input');
  const charCount = document.getElementById('char-count');
  const charNoSpace = document.getElementById('char-nospace');
  const wordCount = document.getElementById('word-count');

  if (!input) return;

  const text = input.value;
  const trimmed = text.trim();

  if (charCount) charCount.textContent = text.length;
  if (charNoSpace) charNoSpace.textContent = text.replace(/\s/g, '').length;
  if (wordCount) wordCount.textContent = trimmed ? trimmed.split(/\s+/).length : 0;
}

// =========================================================
// TOOL: QR CODE GENERATOR
// =========================================================
function qrGeneralas() {
  const input = document.getElementById('qr-input');
  const img = document.getElementById('qr-image');
  if (!input || !img) return;

  const text = input.value.trim() || 'https://vilmosweb.hu';
  img.src = `https://qrserver.com{encodeURIComponent(text)}`;
}

async function qrLetoltes() {
  const img = document.getElementById('qr-image');
  if (!img || !img.src) return;

  try {
    const response = await fetch(img.src);
    const blob = await response.blob();
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'vilmosweb-qr.png';
    a.click();
    URL.revokeObjectURL(url);
  } catch (e) {
    window.open(img.src, '_blank');
  }
}

// =========================================================
// TOOL: TO-DO CHECKLIST (AUTO-SAVING)
// =========================================================
let todoLista = JSON.parse(localStorage.getItem('vilmosweb_todos') || '[]');

function todoMentes() {
  localStorage.setItem('vilmosweb_todos', JSON.stringify(todoLista));
}

function todoMegjelenites() {
  const listEl = document.getElementById('todo-list');
  const counterEl = document.getElementById('todo-counter');
  if (!listEl) return;

  listEl.innerHTML = '';

  todoLista.forEach((item, index) => {
    const li = document.createElement('li');
    li.className = `todo-item ${item.done ? 'kesz' : ''}`;

    const label = document.createElement('label');
    label.className = 'todo-label';

    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.checked = item.done;
    checkbox.onchange = () => todoAtkapcsolas(index);

    const span = document.createElement('span');
    span.className = 'todo-text';
    span.textContent = item.text;

    const delBtn = document.createElement('button');
    delBtn.type = 'button';
    delBtn.className = 'todo-delete';
    delBtn.textContent = '✕';
    delBtn.title = 'Törlés';
    delBtn.onclick = () => todoTorles(index);

    label.appendChild(checkbox);
    label.appendChild(span);
    li.appendChild(label);
    li.appendChild(delBtn);
    listEl.appendChild(li);
  });

  if (counterEl) {
    const doneCount = todoLista.filter(t => t.done).length;
    counterEl.textContent = `${doneCount} / ${todoLista.length} kész`;
  }
}

function todoHozzaadas(event) {
  if (event) event.preventDefault();
  const input = document.getElementById('todo-input');
  if (!input) return false;

  const text = input.value.trim();
  if (!text) return false;

  todoLista.push({ text, done: false });
  todoMentes();
  todoMegjelenites();

  input.value = '';
  return false;
}

function todoAtkapcsolas(index) {
  if (todoLista[index]) {
    todoLista[index].done = !todoLista[index].done;
    todoMentes();
    todoMegjelenites();
  }
}

function todoTorles(index) {
  todoLista.splice(index, 1);
  todoMentes();
  todoMegjelenites();
}
