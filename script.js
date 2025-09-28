/* ---------------------
   LocalStorage Helpers
---------------------- */
function getUsers() {
  return JSON.parse(localStorage.getItem('users') || '{}');
}
function saveUsers(users) {
  localStorage.setItem('users', JSON.stringify(users));
}
function setLoggedIn(username) {
  localStorage.setItem('loggedInUser', username);
}
function getLoggedIn() {
  return localStorage.getItem('loggedInUser');
}
function logout() {
  localStorage.removeItem('loggedInUser');
  location.href = 'login.html';
}

/* ---------------------
   REGISTER
---------------------- */
const regForm = document.getElementById('registerForm');
if (regForm) {
  regForm.addEventListener('submit', function(e) {
    e.preventDefault();
    const f = new FormData(regForm);
    const username = f.get('username').trim();
    const fullname = f.get('fullname').trim();
    const email = f.get('email').trim();
    const phone = f.get('phone').trim();
    const password = f.get('password');

    const msg = document.getElementById('regMsg');
    if (!username || !password) {
      msg.textContent = 'Please fill required fields.';
      return;
    }

    const users = getUsers();
    if (users[username]) {
      msg.textContent = 'Username already taken.';
      return;
    }

    users[username] = { username, fullname, email, phone, password };
    saveUsers(users);

    msg.style.color = 'green';
    msg.textContent = 'Registered successfully — redirecting to login...';
    setTimeout(() => location.href = 'login.html', 1200);
  });
}

/* ---------------------
   LOGIN
---------------------- */
const loginForm = document.getElementById('loginForm');
if (loginForm) {
  loginForm.addEventListener('submit', function(e) {
    e.preventDefault();
    const f = new FormData(loginForm);
    const username = f.get('username').trim();
    const password = f.get('password').trim();

    const msg = document.getElementById('loginMsg');
    const users = getUsers();

    if (!users[username]) {
      msg.textContent = 'No account with that username.';
      return;
    }
    if (users[username].password !== password) {
      msg.textContent = 'Incorrect password.';
      return;
    }

    setLoggedIn(username);
    msg.style.color = 'green';
    msg.textContent = 'Login successful — redirecting to dashboard...';
    setTimeout(() => location.href = 'dashboard.html', 700);
  });
}

/* ---------------------
   DASHBOARD ACCESS CONTROL
---------------------- */
if (location.pathname.endsWith('dashboard.html')) {
  const user = getLoggedIn();
  if (!user) {
    location.href = 'login.html';
  }
}

/* ---------------------
   LOGOUT BUTTON
---------------------- */
const logoutBtn = document.getElementById('logoutBtn');
if (logoutBtn) {
  logoutBtn.addEventListener('click', logout);
}

/* Frame form on dashboard */
const frameForm = document.getElementById('frameForm');
if (frameForm){
  frameForm.addEventListener('submit', function(e){
    e.preventDefault();
    const f = new FormData(frameForm);
    const data = {};
    for (const [k,v] of f.entries()) data[k] = v;
    // For demo we just show a success message; in real app POST to backend
    const m = document.getElementById('frmMsg');
    m.style.color = 'green';
    m.textContent = 'Form submitted (demo). Data saved to console.';
    console.log('Frame form data:', data);
    setTimeout(()=> m.textContent = '', 3000);
  });
}
