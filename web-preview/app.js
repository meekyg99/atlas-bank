/* ── DOM refs ── */
const screens = {
  login: document.getElementById('screen-login'),
  signup: document.getElementById('screen-signup'),
  mfa: document.getElementById('screen-mfa'),
  home: document.getElementById('screen-home'),
  acctList: document.getElementById('screen-acct-list'),
  accounts: document.getElementById('screen-accounts'),
  transfer: document.getElementById('screen-transfer'),
  zelle: document.getElementById('screen-zelle'),
  cards: document.getElementById('screen-cards'),
  budget: document.getElementById('screen-budget'),
  profile: document.getElementById('screen-profile')
};

const tabs = document.getElementById('tabs');
const loading = document.getElementById('loading');
const loadingText = document.getElementById('loading-text');
const toast = document.getElementById('toast');
const appHeader = document.getElementById('app-header');
const homeIndicator = document.getElementById('home-indicator');
const btnViewPan = document.getElementById('btn-view-pan');
const cardPan = document.getElementById('card-pan');
const greetingEl = document.getElementById('greeting');

let panVisible = false;
let acctNumRevealed = false;

/* ── Account data ── */
const accountsData = {
  checking: {
    name: 'Checking',
    balance: '$752,841.33',
    acctMasked: '••••1209',
    acctFull: '3842 7610 1209',
    routing: '021000021',
    transactions: [
      { icon: '💼', title: 'Payroll', sub: 'Chase Corp', amount: '+$28,500.00', type: 'plus', date: 'Today' },
      { icon: '🛒', title: 'Groceries', sub: 'Whole Foods', amount: '-$312.47', type: 'minus', date: 'Today' },
      { icon: '🏠', title: 'Mortgage Payment', sub: 'Chase Home', amount: '-$4,250.00', type: 'minus', date: 'Yesterday' },
      { icon: '⚡', title: 'Electric Bill', sub: 'ConEdison', amount: '-$287.03', type: 'minus', date: 'Yesterday' },
      { icon: '🍔', title: 'Restaurant', sub: 'Nobu NYC', amount: '-$425.80', type: 'minus', date: 'Feb 18' },
      { icon: '⛽', title: 'Gas', sub: 'Shell Station', amount: '-$88.20', type: 'minus', date: 'Feb 18' }
    ]
  },
  savings: {
    name: 'Savings',
    balance: '$245,918.76',
    acctMasked: '••••4421',
    acctFull: '3842 9901 4421',
    routing: '021000021',
    transactions: [
      { icon: '💰', title: 'Interest Credit', sub: 'Monthly APY', amount: '+$1,024.33', type: 'plus', date: 'Today' },
      { icon: '↔️', title: 'Transfer from Checking', sub: 'Internal', amount: '+$10,000.00', type: 'plus', date: 'Yesterday' },
      { icon: '↔️', title: 'Transfer to Premium', sub: 'Internal', amount: '-$5,000.00', type: 'minus', date: 'Feb 15' }
    ]
  },
  momentum: {
    name: 'Momentum Savings',
    balance: '$847.22',
    acctMasked: '••••7735',
    acctFull: '3842 5520 7735',
    routing: '021000021',
    transactions: [
      { icon: '💰', title: 'Interest Credit', sub: 'Monthly APY', amount: '+$3.55', type: 'plus', date: 'Today' },
      { icon: '↔️', title: 'Withdrawal', sub: 'To Checking', amount: '-$10,000.00', type: 'minus', date: 'Feb 10' },
      { icon: '↔️', title: 'Auto-Deposit', sub: 'From Checking', amount: '+$5,000.00', type: 'plus', date: 'Feb 1' },
      { icon: '🎯', title: 'Goal Bonus', sub: 'Savings milestone', amount: '+$100.00', type: 'plus', date: 'Dec 15' }
    ]
  },
  premium: {
    name: 'Premium Savings',
    balance: '$612.50',
    acctMasked: '••••3382',
    acctFull: '3842 8814 3382',
    routing: '021000021',
    transactions: [
      { icon: '💰', title: 'Interest Credit', sub: 'Premium APY 4.85%', amount: '+$2.97', type: 'plus', date: 'Today' },
      { icon: '↔️', title: 'Withdrawal', sub: 'To Checking', amount: '-$50,000.00', type: 'minus', date: 'Feb 15' },
      { icon: '↔️', title: 'Transfer In', sub: 'From Savings', amount: '+$25,000.00', type: 'plus', date: 'Feb 10' }
    ]
  },
  'money-market': {
    name: 'Money Market',
    balance: '$17,612.50',
    acctMasked: '••••5590',
    acctFull: '3842 6673 5590',
    routing: '021000021',
    transactions: [
      { icon: '💰', title: 'Interest Credit', sub: 'Monthly APY', amount: '+$73.39', type: 'plus', date: 'Today' },
      { icon: '↔️', title: 'Deposit', sub: 'Mobile check', amount: '+$2,500.00', type: 'plus', date: 'Feb 5' },
      { icon: '📝', title: 'Annual Fee', sub: 'Account maintenance', amount: '-$25.00', type: 'minus', date: 'Jan 31' }
    ]
  }
};

let currentAcct = null;

/* ── Greeting based on time of day ── */
function setGreeting() {
  const h = new Date().getHours();
  let g = 'Good evening';
  if (h < 12) g = 'Good morning';
  else if (h < 17) g = 'Good afternoon';
  if (greetingEl) greetingEl.textContent = `${g}, Shagufta 👋`;
}
setGreeting();

/* ── Island status (no-op — real device handles this) ── */
function setIslandStatus() {}

/* ── Toast ── */
function showToast(message) {
  toast.textContent = message;
  toast.hidden = false;
  requestAnimationFrame(() => toast.classList.add('show'));
  setTimeout(() => {
    toast.classList.remove('show');
    setTimeout(() => { toast.hidden = true; }, 220);
  }, 1600);
}

/* ── Loading overlay ── */
function withLoading(text, task, afterStatus = '') {
  loadingText.textContent = text;
  loading.hidden = false;
  setIslandStatus('Processing…');
  return new Promise((resolve) => {
    setTimeout(() => {
      task();
      loading.hidden = true;
      if (afterStatus) setIslandStatus(afterStatus);
      resolve();
    }, 900);
  });
}

/* ── Screen navigation ── */
function show(screenName) {
  Object.values(screens).forEach((el) => el && el.classList.remove('active'));

  // Always dismiss tax-hold overlays when navigating anywhere
  const o1 = document.getElementById('tax-hold-overlay');
  const o2 = document.getElementById('zelle-tax-hold-overlay');
  if (o1) o1.hidden = true;
  if (o2) o2.hidden = true;

  // Support both camelCase key and hyphenated name
  const key = screenName === 'acct-list' ? 'acctList' : screenName;
  const target = screens[key];
  if (target) target.classList.add('active');

  const isAuth = screenName === 'login' || screenName === 'signup' || screenName === 'mfa';
  if (tabs) tabs.classList.toggle('is-hidden', isAuth);
  if (appHeader) appHeader.classList.toggle('is-hidden', isAuth);
  if (homeIndicator) homeIndicator.classList.toggle('is-hidden', isAuth);

  // Always reset transfer screen to step-1 when navigating to it
  if (screenName === 'transfer') {
    document.getElementById('transfer-step-1').hidden = false;
    document.getElementById('transfer-step-2').hidden = true;
  }

  // Always reset Zelle screen to step-1 when navigating to it
  if (screenName === 'zelle') {
    document.getElementById('zelle-step-1').hidden = false;
    document.getElementById('zelle-step-2').hidden = true;
  }

  [...tabs.querySelectorAll('button[data-screen]')].forEach((btn) => {
    const s = btn.dataset.screen;
    // Accounts tab highlights for both the list and the detail
    const active = s === screenName || (s === 'acct-list' && screenName === 'accounts');
    btn.classList.toggle('active', active);
  });
}

/* ── Account detail view ── */
function showAccountDetail(acctKey) {
  const acct = accountsData[acctKey];
  if (!acct) return;
  currentAcct = acct;
  acctNumRevealed = false;

  document.getElementById('acct-detail-title').textContent = acct.name;
  document.getElementById('acct-detail-balance').textContent = acct.balance;
  document.getElementById('acct-detail-number').textContent = acct.acctMasked;
  document.getElementById('acct-detail-routing').textContent = acct.routing;

  const txContainer = document.getElementById('acct-detail-transactions');
  let lastDate = '';
  let html = '';
  acct.transactions.forEach(tx => {
    if (tx.date !== lastDate) {
      lastDate = tx.date;
      html += `<p class="date-label">${tx.date}</p>`;
    }
    html += `<section class="card" style="margin-bottom:6px"><div class="row"><div class="row-left"><span class="row-icon">${tx.icon}</span><div><strong>${tx.title}</strong><span class="row-sub">${tx.sub}</span></div></div><strong class="${tx.type}">${tx.amount}</strong></div></section>`;
  });
  txContainer.innerHTML = html;

  show('accounts');
}

/* ── Account row clicks (home screen) ── */
document.querySelectorAll('.acct-row[data-acct]').forEach(row => {
  row.addEventListener('click', () => {
    showAccountDetail(row.dataset.acct);
  });
});

/* ── Account detail: reveal/hide account number ── */
document.getElementById('btn-reveal-acct').addEventListener('click', () => {
  if (!currentAcct) return;
  acctNumRevealed = !acctNumRevealed;
  document.getElementById('acct-detail-number').textContent =
    acctNumRevealed ? currentAcct.acctFull : currentAcct.acctMasked;
  showToast(acctNumRevealed ? 'Account number visible' : 'Account number hidden');
});

/* ── OTP auto-advance ── */
document.querySelectorAll('.otp-input').forEach((inp, i, list) => {
  inp.addEventListener('input', () => {
    if (inp.value.length === 1 && i < list.length - 1) list[i + 1].focus();
  });
  inp.addEventListener('keydown', (e) => {
    if (e.key === 'Backspace' && !inp.value && i > 0) list[i - 1].focus();
  });
});

function getOtpCode() {
  return [...document.querySelectorAll('.otp-input')].map(i => i.value).join('');
}

/* ── Sign In ── */
document.getElementById('btn-signin').addEventListener('click', () => {
  const username = document.getElementById('username').value.trim();
  const pwd = document.getElementById('password').value.trim();
  if (!username || !pwd) {
    showToast('Enter your username and password');
    return;
  }
  if (username.includes('@')) {
    showToast('Use your username (not email)');
    return;
  }
  currentUser.username = username;
  currentUser.firstName = username.charAt(0).toUpperCase() + username.slice(1);
  withLoading('Signing in securely…', () => {
    updateProfileUI();
    show('mfa');
  }, 'Awaiting verification');
});

/* ── MFA Verify ── */
document.getElementById('btn-verify').addEventListener('click', () => {
  const code = getOtpCode();
  if (code.length === 6) {
    withLoading('Verifying identity…', () => {
      updateProfileUI();
      show('home');
      showToast(`Welcome to Chase, ${currentUser.firstName}`);
    }, '');
  }
});

/* ── Signup / Create account navigation links ── */
document.getElementById('link-create').addEventListener('click', (e) => {
  e.preventDefault();
  show('signup');
});
document.getElementById('link-back-login').addEventListener('click', (e) => {
  e.preventDefault();
  show('login');
});

/* ── Current user data (defaults for existing user) ── */
let currentUser = {
  firstName: 'Shagufta',
  username: 'ShaguftaK',
  email: 'shagufta.khan@email.com'
};

function updateProfileUI() {
  const initials = currentUser.firstName
    .split(' ')
    .map(w => w[0])
    .join('')
    .toUpperCase()
    .slice(0, 2);
  const avatarEl = document.getElementById('profile-avatar');
  const nameEl   = document.getElementById('profile-name');
  const emailEl  = document.getElementById('profile-email');
  if (avatarEl) avatarEl.textContent = initials || 'U';
  if (nameEl)   nameEl.textContent = currentUser.username;
  if (emailEl)  emailEl.textContent = currentUser.email;
  if (greetingEl) {
    const h = new Date().getHours();
    let g = 'Good evening';
    if (h < 12) g = 'Good morning';
    else if (h < 17) g = 'Good afternoon';
    greetingEl.textContent = `${g}, ${currentUser.firstName} 👋`;
  }
}

/* ── Sign Up: create account ── */
document.getElementById('btn-signup').addEventListener('click', () => {
  const email   = document.getElementById('signup-email').value.trim();
  const username = document.getElementById('signup-username').value.trim();
  const pwd     = document.getElementById('signup-password').value;
  const confirm = document.getElementById('signup-confirm').value;

  if (!email) { showToast('Enter your email address'); return; }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { showToast('Enter a valid email address'); return; }
  if (!username) { showToast('Choose a username'); return; }
  if (username.length < 3) { showToast('Username must be at least 3 characters'); return; }
  if (/[^a-zA-Z0-9._-]/.test(username)) { showToast('Username can only contain letters, numbers, dots, hyphens, and underscores'); return; }
  if (!pwd) { showToast('Create a password'); return; }
  if (pwd.length < 8) { showToast('Password must be at least 8 characters'); return; }
  if (pwd !== confirm) { showToast('Passwords do not match'); return; }

  // Derive a display first name from email (before @)
  const firstName = username.charAt(0).toUpperCase() + username.slice(1);

  currentUser = { firstName, username, email };

  withLoading('Creating your account…', () => {
    updateProfileUI();
    show('mfa');
    showToast('Account created — verify your identity');
  }, 'Awaiting verification');
});

/* ── Transfer: bank name map ── */
const bankNames = {
  chase: 'Chase', bofa: 'Bank of America', wells: 'Wells Fargo',
  citi: 'Citibank', usbank: 'U.S. Bank', td: 'TD Bank',
  pnc: 'PNC Bank', capital: 'Capital One', schwab: 'Charles Schwab',
  ally: 'Ally Bank', other: 'Other / International'
};

/* ── Transfer: step 1 → step 2 ── */
const taxHold = true; // Tax filing hold flag
document.getElementById('btn-send').addEventListener('click', () => {
  const bank   = document.getElementById('transfer-bank').value;
  const name   = document.getElementById('recipient-name').value.trim();
  const acct   = document.getElementById('recipient-acct').value.trim();
  const routing = document.getElementById('recipient-routing').value.trim();
  const amount = document.getElementById('amount').value.trim();

  if (!bank)    { showToast('Please select a bank'); return; }
  if (!name)    { showToast("Enter recipient's full name"); return; }
  if (!acct || acct.length < 4)  { showToast('Enter a valid account number'); return; }
  if (!routing || routing.length !== 9) { showToast('Routing number must be 9 digits'); return; }
  if (!amount || isNaN(parseFloat(amount))) { showToast('Enter a valid amount'); return; }

  if (taxHold) {
    document.getElementById('tax-hold-overlay').hidden = false;
    return;
  }

  const maskedAcct = '••••' + acct.slice(-4);
  const formatted = '$' + parseFloat(amount).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

  withLoading('Processing transfer…', () => {
    // Populate confirmation
    document.getElementById('conf-name').textContent   = name;
    document.getElementById('conf-bank').textContent   = bankNames[bank] || bank;
    document.getElementById('conf-acct').textContent   = maskedAcct;
    document.getElementById('conf-amount').textContent = formatted;

    document.getElementById('transfer-step-1').hidden = true;
    document.getElementById('transfer-step-2').hidden = false;
    showToast("Transfer scheduled – you'll be notified");
  }, '');
});

/* ── Transfer: new transfer (reset form) ── */
document.getElementById('btn-new-transfer').addEventListener('click', () => {
  document.getElementById('transfer-bank').value = '';
  document.getElementById('recipient-name').value = '';
  document.getElementById('recipient-acct').value = '';
  document.getElementById('recipient-routing').value = '';
  document.getElementById('amount').value = '';
  document.getElementById('note').value = '';
  document.getElementById('transfer-step-1').hidden = false;
  document.getElementById('transfer-step-2').hidden = true;
});

/* ── Tax hold: "I understand" dismiss buttons ── */
document.getElementById('btn-tax-understand').addEventListener('click', () => {
  document.getElementById('tax-hold-overlay').hidden = true;
});
document.querySelector('.btn-zelle-tax-understand').addEventListener('click', () => {
  document.getElementById('zelle-tax-hold-overlay').hidden = true;
});

/* ── Zelle: send handler ── */
document.getElementById('btn-zelle-send').addEventListener('click', () => {
  const contact = document.getElementById('zelle-recipient').value.trim();
  const name    = document.getElementById('zelle-name').value.trim();
  const amount  = document.getElementById('zelle-amount').value.trim();

  if (!contact) { showToast('Enter email or mobile number'); return; }
  if (!name)    { showToast("Enter recipient's name"); return; }
  if (!amount || isNaN(parseFloat(amount))) { showToast('Enter a valid amount'); return; }

  if (taxHold) {
    document.getElementById('zelle-tax-hold-overlay').hidden = false;
    return;
  }

  const formatted = '$' + parseFloat(amount).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

  withLoading('Sending via Zelle…', () => {
    document.getElementById('zelle-conf-name').textContent    = name;
    document.getElementById('zelle-conf-contact').textContent = contact;
    document.getElementById('zelle-conf-amount').textContent  = formatted;

    document.getElementById('zelle-step-1').hidden = true;
    document.getElementById('zelle-step-2').hidden = false;
    showToast('Payment sent via Zelle!');
  }, '');
});

/* ── Zelle: new payment (reset form) ── */
document.getElementById('btn-new-zelle').addEventListener('click', () => {
  document.getElementById('zelle-recipient').value = '';
  document.getElementById('zelle-name').value = '';
  document.getElementById('zelle-amount').value = '';
  document.getElementById('zelle-note').value = '';
  document.getElementById('zelle-step-1').hidden = false;
  document.getElementById('zelle-step-2').hidden = true;
});

/* ── Card freeze ── */
let frozen = false;
document.getElementById('btn-freeze').addEventListener('click', () => {
  withLoading('Updating card…', () => {
    frozen = !frozen;
    document.getElementById('card-status').textContent = frozen ? 'Frozen' : 'Active';
    showToast(frozen ? 'Card frozen' : 'Card reactivated');
  }, '');
});

/* ── Card number reveal ── */
if (btnViewPan && cardPan) {
  btnViewPan.addEventListener('click', () => {
    panVisible = !panVisible;
    cardPan.textContent = panVisible ? '5399 1234 5678 9012' : '5399 •••• •••• 9012';
    showToast(panVisible ? 'Card number visible' : 'Card number hidden');
    setIslandStatus(panVisible ? 'Sensitive data' : '');
  });
}

/* ── Sign out ── */
document.getElementById('btn-signout').addEventListener('click', () => {
  withLoading('Signing out…', () => {
    show('login');
    document.getElementById('username').value = 'ShaguftaK';
    document.getElementById('password').value = '';
    document.querySelectorAll('.otp-input').forEach(i => i.value = '');
  }, '');
});

/* ── Tab navigation ── */
tabs.addEventListener('click', (e) => {
  const btn = e.target.closest('button[data-screen]');
  if (!btn) return;
  const target = btn.dataset.screen;
  show(target);
});

/* ── Quick-action buttons on home ── */
document.querySelectorAll('.qa[data-screen]').forEach(btn => {
  btn.addEventListener('click', () => {
    const target = btn.dataset.screen;
    if (target) show(target);
  });
});

/* ── See-all / any element with data-screen ── */
document.querySelectorAll('[data-screen].see-all-btn').forEach(btn => {
  btn.addEventListener('click', () => show(btn.dataset.screen));
});

/* ── Accounts list rows ── */
document.querySelectorAll('.acct-list-row[data-acct]').forEach(row => {
  row.addEventListener('click', () => showAccountDetail(row.dataset.acct));
});

/* ── Back button from detail → list ── */
document.getElementById('btn-acct-back').addEventListener('click', () => {
  show('acct-list');
});

/* ── Profile sign out ── */
document.getElementById('btn-profile-signout').addEventListener('click', () => {
  withLoading('Signing out…', () => {
    show('login');
    document.getElementById('username').value = 'ShaguftaK';
    document.getElementById('password').value = '';
    document.querySelectorAll('.otp-input').forEach(i => i.value = '');
  }, '');
});

/* ── Face ID sign in ── */
const faceIdBtn = document.getElementById('btn-faceid');
if (faceIdBtn) {
  faceIdBtn.addEventListener('click', () => {
    withLoading('Authenticating with Face ID…', () => {
      updateProfileUI();
      show('home');
      showToast(`Welcome back, ${currentUser.firstName}`);
    }, '');
  });
}

/* ── Init ── */
show('login');
setIslandStatus('', false);
