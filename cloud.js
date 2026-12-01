const config = window.FORM_AI_FIREBASE;
const authForm = $6('authForm');
const member = $6('memberPanel');
const profileForm = $6('profileForm');
const status = $6('cloudStatus');
const nickname = profileForm.elements.displayName;
const collections = ['routines', 'history', 'profile'];
let auth, db, api, login, active;

function report(message, mode) {
  status.textContent = message;
  $6('homeMode').textContent = mode;
}

function readLocal(key) {
  try { return JSON.parse(localStorage.getItem(key)) || {}; }
  catch { return {}; }
}

function switchTraining(key) {
  if ($6('camScreen').classList.contains('active')) endWorkout(true);
  closeOverlay('ovSum');
  trainingKey = key;
  state6 = { ...freshTraining(), ...readLocal(key) };
  edit6 = null;
  pick6 = 'draft';
  showLegacyAi();
  nav6('pg-profile');
}

function validData(kind, row) {
  if (!row || typeof row.name !== 'string') return false;
  if (kind === 'profile') return row.name.length <= 40;
  if (!safeId(row.id)) return false;
  if (kind === 'routines') return Array.isArray(row.exercises) && row.exercises.every(id => typeof id === 'string');
  return Number.isFinite(row.end) && Array.isArray(row.items) && row.items.every(item =>
    item && typeof item.exercise === 'string' && Array.isArray(item.sets) &&
    item.sets.every(set => set && typeof set === 'object'));
}

function rowsFor(kind) {
  return kind === 'profile'
    ? { details: { name: state6.displayName || '' } }
    : Object.fromEntries(state6[kind].filter(row => validData(kind, row)).map(row => [row.id, row]));
}

function showSync(session) {
  if (session !== active) return;
  $6('importGuest').disabled = session.ready.size < collections.length;
  if (session.error) report(session.error, '會員模式 · 同步暫停');
  else if (!navigator.onLine) report('目前離線。變更保留在此瀏覽器，連線後會重試。', '會員模式 · 離線');
  else if (Object.keys(session.queue).length) report('正在同步變更…', '會員模式 · 同步中');
  else if (session.ready.size < collections.length) report('正在讀取雲端資料…', '會員模式 · 連線中');
  else report('課表、已儲存紀錄與顯示名稱已同步。', '會員模式 · 已同步');
}

function persistQueue(session) {
  localStorage.setItem(session.key + ':queue', JSON.stringify(session.queue));
}

async function sendQueue(session) {
  if (session.sending || session !== active || !navigator.onLine || session.error) return;
  session.sending = true;
  showSync(session);
  try {
    for (const key of Object.keys(session.queue)) {
      if (session !== active || session.error) break;
      const change = session.queue[key];
      const ref = api.doc(db, 'users', session.uid, change.kind, change.id);
      if (change.row) await api.setDoc(ref, change.row);
      else await api.deleteDoc(ref);
      if (session !== active) break;
      if (session.queue[key] === change) {
        delete session.queue[key];
        persistQueue(session);
      }
    }
  } catch {
    session.error = '同步失敗。變更已留在瀏覽器，可重新登入或恢復連線後重試。';
  } finally {
    session.sending = false;
    showSync(session);
    if (session === active && !session.error && navigator.onLine && Object.keys(session.queue).length) {
      void sendQueue(session);
    }
  }
}

window.syncTraining = function () {
  const session = active;
  if (!session) return;
  for (const kind of collections) {
    const before = session.baseline[kind];
    const current = rowsFor(kind);
    for (const id of new Set([...Object.keys(before), ...Object.keys(current)])) {
      if (JSON.stringify(before[id]) !== JSON.stringify(current[id])) {
        session.queue[kind + '/' + id] = { kind, id, row: current[id] || null };
      }
    }
    session.baseline[kind] = JSON.parse(JSON.stringify(current));
  }
  persistQueue(session);
  showSync(session);
  void sendQueue(session);
};

function refreshFromCloud(session, kind, snapshot) {
  if (session !== active || snapshot.metadata.fromCache || snapshot.metadata.hasPendingWrites) return;
  const current = rowsFor(kind);
  const records = Object.create(null);
  snapshot.forEach(doc => {
    const row = doc.data();
    if (validData(kind, row) && (kind === 'profile' ? doc.id === 'details' : doc.id === row.id)) {
      records[doc.id] = row;
    }
  });
  for (const change of Object.values(session.queue)) {
    if (kind !== change.kind) continue;
    if (change.row) records[change.id] = change.row;
    else delete records[change.id];
  }
  session.ready.add(kind);
  if (kind === 'profile') {
    state6.displayName = records.details?.name || '';
    if (document.activeElement !== nickname) nickname.value = state6.displayName;
  } else {
    state6[kind] = Object.values(records);
    if (kind === 'history') state6.history.sort((a, b) => b.end - a.end);
  }
  session.baseline[kind] = JSON.parse(JSON.stringify(rowsFor(kind)));
  try { localStorage.setItem(trainingKey, JSON.stringify(state6)); }
  catch { session.error = '本機備存失敗，請檢查瀏覽器的儲存設定。'; }
  if (kind === 'history' && JSON.stringify(current) !== JSON.stringify(records)) stats6();
  const page = document.querySelector('.page.active')?.id;
  if (page === 'pg-home') homeRender7();
  if (page === 'pg-workout' && kind === 'routines' && !edit6 && !state6.draft) render6();
  showSync(session);
}

function sessionChanged(user) {
  if (active) {
    active.stop.forEach(unsubscribe => unsubscribe());
    active = null;
  }
  authForm.hidden = Boolean(user);
  member.hidden = !user;
  if (!user) {
    if (trainingKey !== V6KEY) switchTraining(V6KEY);
    $6('emailLabel').textContent = '';
    nickname.value = '';
    report('本機模式 · 登入後可使用會員同步。', '本機模式');
    return;
  }
  const key = 'formai_v8:' + config.projectId + ':' + user.uid;
  switchTraining(key);
  const session = { uid: user.uid, key, queue: readLocal(key + ':queue'),
    baseline: Object.fromEntries(collections.map(kind => [kind, rowsFor(kind)])),
    ready: new Set(), stop: [], error: '', sending: false };
  active = session;
  $6('emailLabel').textContent = user.email || '';
  nickname.value = state6.displayName || '';
  for (const kind of collections) {
    const ref = api.collection(db, 'users', user.uid, kind);
    session.stop.push(api.onSnapshot(ref, { includeMetadataChanges: true },
      snapshot => refreshFromCloud(session, kind, snapshot), () => {
        session.error = '無法讀取雲端資料，請確認 Firestore 與安全規則已設定。';
        showSync(session);
      }));
  }
  showSync(session);
  void sendQueue(session);
}

function authError(error) {
  const messages = {
    'auth/invalid-credential': '電子郵件或密碼有誤。',
    'auth/email-already-in-use': '這個電子郵件已有帳號。',
    'auth/weak-password': '密碼須符合 Firebase 專案的安全要求。',
    'auth/network-request-failed': '目前連不上登入服務。',
    'auth/operation-not-allowed': '請在 Firebase 啟用電子郵件／密碼登入。',
    'auth/unauthorized-domain': '請在 Firebase 登入設定加入這個網站的網域。'
  };
  return messages[error?.code] || '會員操作失敗，請確認 Firebase 設定後再試。';
}

authForm.addEventListener('submit', async event => {
  event.preventDefault();
  if (!auth || login) return;
  login = true;
  for (const button of authForm.querySelectorAll('button')) button.disabled = true;
  const { email, password } = authForm.elements;
  try {
    const action = event.submitter?.value === 'register'
      ? api.createUserWithEmailAndPassword : api.signInWithEmailAndPassword;
    await action(auth, email.value.trim(), password.value);
    authForm.reset();
  } catch (error) { report(authError(error), '本機模式'); }
  finally {
    password.value = '';
    login = false;
    for (const button of authForm.querySelectorAll('button')) button.disabled = false;
  }
});

profileForm.addEventListener('submit', event => {
  event.preventDefault();
  if (!active) return;
  state6.displayName = nickname.value.trim();
  save6();
});

$6('importGuest').addEventListener('click', () => {
  if (!active || active.ready.size < collections.length || !confirm('將此瀏覽器的本機課表與紀錄複製到目前帳號？')) return;
  const guest = readLocal(V6KEY);
  for (const kind of ['routines', 'history']) {
    const ids = new Set(state6[kind].map(row => row.id));
    const rows = Array.isArray(guest[kind]) ? guest[kind] : [];
    state6[kind].push(...rows.filter(row => validData(kind, row) && !ids.has(row.id)));
  }
  state6.history.sort((a, b) => b.end - a.end);
  save6();
  stats6();
});

$6('signOut').addEventListener('click', async () => {
  if (!active) return;
  try { await api.signOut(auth); }
  catch (error) { report(authError(error), '會員模式'); }
});

window.addEventListener('offline', () => { if (active) showSync(active); });
window.addEventListener('online', () => {
  if (!active) return;
  if (active.error && !active.sending) {
    sessionChanged(auth.currentUser);
  } else {
    showSync(active);
    void sendQueue(active);
  }
});

async function initCloud() {
  if (!config || !['apiKey', 'authDomain', 'projectId', 'appId'].every(key => config[key])) {
    report('本機模式 · 此網站尚未設定 Firebase。課表與紀錄保存在此瀏覽器。', '本機模式');
    return;
  }
  report('正在載入會員服務…', '本機模式 · 會員服務載入中');
  try {
    const base = 'https://www.gstatic.com/firebasejs/11.10.0/';
    const [core, identity, store] = await Promise.all([
      import(base + 'firebase-app.js'), import(base + 'firebase-auth.js'), import(base + 'firebase-firestore.js')
    ]);
    api = { ...identity, ...store };
    const app = core.initializeApp(config);
    auth = api.getAuth(app);
    db = api.getFirestore(app);
    await api.setPersistence(auth, api.browserSessionPersistence);
    api.onAuthStateChanged(auth, sessionChanged);
  } catch { report('本機模式 · 會員服務載入失敗，請檢查網路或 Firebase 設定。', '本機模式'); }
}
void initCloud();
