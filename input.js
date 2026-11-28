// =========================================================
// LOGIN PAGE LOGIC (index.html)
// =========================================================
function runCubeLoader(message, callback) {
  const loaderScreen = document.getElementById('cube-loader-screen');
  const loaderText = document.getElementById('cube-loader-text');
  const progressBar = document.getElementById('cube-progress-bar');

  if (!loaderScreen || !loaderText || !progressBar) return;

  loaderText.textContent = message;
  loaderScreen.classList.remove('fade-out');

  progressBar.classList.remove('animate-3s');
  void progressBar.offsetWidth;
  progressBar.classList.add('animate-3s');

  setTimeout(() => {
    if (callback) {
      callback();
    } else {
      loaderScreen.classList.add('fade-out');
    }
  }, 3000);
}

function handleLogin(event) {
  if (event) event.preventDefault();
  const userInput = document.getElementById('username');
  const passInput = document.getElementById('password');
  const rememberCheckbox = document.getElementById('rememberMe');
  const errorMsg = document.getElementById('errorMessage');

  if (!userInput || !passInput) return;

  const user = userInput.value.trim();
  const pass = passInput.value;
  const rememberMe = rememberCheckbox ? rememberCheckbox.checked : false;

  if ((user === "admin" && pass === "owner") || (user === "guest" && pass === "123")) {
    if (errorMsg) errorMsg.style.display = "none";

    if (rememberMe) {
      localStorage.setItem('vilmosweb_saved_user', user);
    } else {
      localStorage.removeItem('vilmosweb_saved_user');
    }

    runCubeLoader("Hitelesítés sikeres! Belépés...", () => {
      window.location.href = "dashboard.html";
    });
  } else {
    if (errorMsg) errorMsg.style.display = "block";
  }
}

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
var WORKSPACE_PASSWORD = "owner";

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

  // Save posts to localStorage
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
// PAGE INITIALIZATION
// =========================================================
window.addEventListener('DOMContentLoaded', () => {
  // 1. Login Page Init
  const loaderScreen = document.getElementById('cube-loader-screen');
  if (loaderScreen) {
    const savedUser = localStorage.getItem('vilmosweb_saved_user');
    const usernameField = document.getElementById('username');
    const rememberBox = document.getElementById('rememberMe');

    if (savedUser && usernameField) {
      usernameField.value = savedUser;
      if (rememberBox) rememberBox.checked = true;
    }
    runCubeLoader("vilmosweb.hu betöltése...");
  }

  // 2. Dashboard Notes Auto-Save Init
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

  // 3. Load saved blog posts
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

  // 4. Restore active dashboard tab & unlocked workspace state
  const savedTab = sessionStorage.getItem('vilmosweb_active_tab');
  if (savedTab && document.getElementById(savedTab)) {
    mutasd(savedTab);