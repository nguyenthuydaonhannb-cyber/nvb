// ==UserScript==
// @name         HH3D Account Switcher
// @namespace    https://github.com/nguyenthuydaonhannb-cyber/nvb
// @updateURL    https://raw.githubusercontent.com/nguyenthuydaonhannb-cyber/nvb/main/HH3D-Account-Switcher.user.js
// @downloadURL  https://raw.githubusercontent.com/nguyenthuydaonhannb-cyber/nvb/main/HH3D-Account-Switcher.user.js
// @version      1.0.7
// @description  Lưu và chuyển đổi nhiều tài khoản HH3D ngay trên trình duyệt
// @match        https://hoathinh3d.si/*
// @match        http://hoathinh3d.si/*
// @include      https://hoathinh3d.*/*
// @include      http://hoathinh3d.*/*
// @grant        GM_getValue
// @grant        GM_setValue
// @grant        GM_deleteValue
// @run-at       document-idle
// ==/UserScript==

(() => {
  'use strict';

  const STORE = 'hh3d_as_accounts_v1';
  const PENDING = 'hh3d_as_pending_v1';
  const POSITION = 'hh3d_as_position_v1';
  const UI_STATE = 'hh3das_ui_state_v1';
  const LOGOUT_URL = location.origin + '/my-account/user-logout';
  const $ = (s, root = document) => root.querySelector(s);
  const sleep = ms => new Promise(resolve => setTimeout(resolve, ms));
  const getAccounts = () => GM_getValue(STORE, []);
  const saveAccounts = value => GM_setValue(STORE, value);
  const currentUserId = () => {
    try {
      const a = window.hh3dData && window.hh3dData.userId;
      if (a !== undefined && a !== null && String(a)) return String(a);
    } catch (_) {}
    try {
      const b = window.sk_online_users && window.sk_online_users.current_user_id;
      if (b !== undefined && b !== null && String(b)) return String(b);
    } catch (_) {}
    const profileLink = document.querySelector('#navdrop .menu-bar a[href*="/profile/"], #navdrop a[href*="/profile/"]');
    const match = profileLink && profileLink.getAttribute('href')?.match(/\/profile\/(\d+)/);
    return match ? match[1] : '';
  };
  const loggedIn = () => {
    try {
      const value = window.hh3dData && window.hh3dData.loggedIn;
      if (String(value) === '1' || String(value).toLowerCase() === 'true') return true;
    } catch (_) {}
    try {
      const onlineId = window.sk_online_users && window.sk_online_users.current_user_id;
      if (onlineId !== undefined && onlineId !== null && String(onlineId) && String(onlineId) !== '0') return true;
    } catch (_) {}
    // Fallback theo giao diện tài khoản thực tế đã xác nhận trong HTML HH3D.
    return !!document.querySelector('#navdrop .menu-bar, #ch_head_name, #navdrop a[href*="/profile/"]');
  };
  const setStatus = message => {
    const el = $('#hh3das-status');
    if (el) el.textContent = message;
  };

  let activeId = '';
  let busy = false;

  function makePanel() {
    if ($('#hh3das-panel')) return;
    const panel = document.createElement('section');
    panel.id = 'hh3das-panel';
    panel.innerHTML = `
      <div id="hh3das-head"><span>HH3D Accounts</span><div><button id="hh3das-close" title="Thu gọn về icon">×</button></div></div>
      <div id="hh3das-body">
        <div id="hh3das-status">Sẵn sàng</div>
        <div class="hh3das-form">
          <input id="hh3das-username" type="text" autocomplete="username" placeholder="Tên đăng nhập HH3D">
          <input id="hh3das-password" type="password" autocomplete="new-password" placeholder="Mật khẩu">
          <input id="hh3das-editing" type="hidden" value="">
          <div class="hh3das-form-actions"><button id="hh3das-save">Lưu tài khoản</button><button id="hh3das-cancel" type="button">Hủy sửa</button></div>
        </div>
        <div class="hh3das-list-title">Danh sách tài khoản</div>
        <div id="hh3das-list"></div>
        <div class="hh3das-actions"><button id="hh3das-next">Chuyển tài khoản tiếp theo</button></div>
        <div class="hh3das-note">Mật khẩu được lưu trong bộ nhớ Tampermonkey trên trình duyệt này.</div>
      </div>`;
    const style = document.createElement('style');
    style.textContent = `
      #hh3das-panel{position:fixed;z-index:2147483646;right:18px;top:110px;width:280px;background:#20252d;color:#f3f4f6;border:1px solid #505967;border-radius:10px;box-shadow:0 5px 24px #0006;font:13px/1.4 Arial,sans-serif}
      #hh3das-head{display:flex;justify-content:space-between;align-items:center;padding:10px 12px;background:#303844;border-radius:10px 10px 0 0;font-weight:700;cursor:move}
      #hh3das-head button{background:transparent;color:#fff;border:0;font-size:18px;cursor:pointer;margin-left:8px}
      #hh3das-body{padding:10px}
      #hh3das-status{padding:7px 8px;margin-bottom:8px;background:#151a20;border-radius:6px;color:#a8d8ff;min-height:18px;overflow-wrap:anywhere}
      .hh3das-form{display:flex;flex-direction:column;gap:6px;margin-bottom:10px}
      .hh3das-form input{box-sizing:border-box;width:100%;padding:8px;border:1px solid #596575;border-radius:5px;background:#151a20;color:#fff;font-size:13px}
      .hh3das-form-actions{display:flex;gap:6px}
      .hh3das-form-actions button{flex:1}
      #hh3das-save{background:#286b55!important}
      #hh3das-cancel{background:#586273!important}
      .hh3das-list-title{font-weight:700;margin:6px 0}
      #hh3das-list{display:flex;flex-direction:column;gap:6px;max-height:230px;overflow:auto}
      .hh3das-account{display:flex;align-items:center;gap:5px;background:#303844;border-radius:6px;padding:6px}
      .hh3das-account .hh3das-login{flex:1;text-align:left;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
      #hh3das-panel button{border:0;border-radius:5px;padding:7px 9px;cursor:pointer;background:#455264;color:#fff}
      #hh3das-panel button:hover{filter:brightness(1.15)}
      .hh3das-account .hh3das-edit{background:#586273}.hh3das-account .hh3das-del{background:#713e43}
      .hh3das-actions{display:flex;flex-direction:column;gap:6px;margin-top:9px}
      #hh3das-add{background:#286b55!important}#hh3das-next{background:#315d91!important}
      .hh3das-note{font-size:10px;color:#aab2bd;margin-top:8px}
      #hh3das-launch{position:fixed;z-index:2147483647;left:auto;right:18px;top:110px;border:0;border-radius:50%;width:48px;height:48px;min-width:48px;padding:0;background:#245d91;color:white;font-size:21px;cursor:grab;touch-action:none;user-select:none;-webkit-user-select:none;box-shadow:0 3px 14px #0008;display:flex;align-items:center;justify-content:center}
      #hh3das-launch:active{cursor:grabbing;transform:scale(.96)}
      @media(max-width:600px){#hh3das-panel{width:min(280px,calc(100vw - 24px));max-height:calc(100dvh - 24px);overflow:auto}#hh3das-launch{width:50px;height:50px}}
    `;
    document.head.append(style);
    document.body.append(panel);
    const savedPos = GM_getValue(POSITION, null);
    if (savedPos && Number.isFinite(savedPos.left) && Number.isFinite(savedPos.top)) {
      panel.style.left = savedPos.left + 'px'; panel.style.top = savedPos.top + 'px';
      panel.style.right = 'auto';
    }
    $('#hh3das-close', panel).addEventListener('click', () => {
      GM_setValue(UI_STATE, 'collapsed');
      panel.style.display = 'none';
      createLauncher(panel);
    });
    $('#hh3das-save', panel).addEventListener('click', () => saveAccountFromForm());
    $('#hh3das-cancel', panel).addEventListener('click', () => clearAccountForm());
    $('#hh3das-next', panel).addEventListener('click', () => switchNext());
    makeDraggable(panel, $('#hh3das-head', panel));
    renderAccounts();
  }

  function makeDraggable(panel, handle, storageKey = POSITION) {
    let start = null;
    let moved = false;
    handle.style.touchAction = 'none';
    handle.addEventListener('pointerdown', e => {
      if (e.target.closest('button') && panel.id !== 'hh3das-launch') return;
      const r = panel.getBoundingClientRect();
      start = {x:e.clientX,y:e.clientY,left:r.left,top:r.top,pointerId:e.pointerId};
      moved = false;
      try { handle.setPointerCapture(e.pointerId); } catch (_) {}
    });
    handle.addEventListener('pointermove', e => {
      if (!start || e.pointerId !== start.pointerId) return;
      const dx=e.clientX-start.x, dy=e.clientY-start.y;
      if (Math.abs(dx)+Math.abs(dy)>4) moved=true;
      const left = Math.max(0, Math.min(innerWidth - panel.offsetWidth, start.left + dx));
      const top = Math.max(0, Math.min(innerHeight - panel.offsetHeight, start.top + dy));
      panel.style.left = left + 'px'; panel.style.top = top + 'px'; panel.style.right = 'auto';
    });
    const finish = e => {
      if (!start || (e && e.pointerId !== start.pointerId)) return;
      const r=panel.getBoundingClientRect();
      GM_setValue(storageKey,{left:r.left,top:r.top});
      start=null;
      if(panel.id==='hh3das-launch') panel.dataset.dragged = moved ? '1' : '0';
    };
    handle.addEventListener('pointerup',finish);
    handle.addEventListener('pointercancel',finish);
  }

  function createLauncher(panel) {
    let launch=$('#hh3das-launch');
    if(launch) return launch;
    launch=document.createElement('button');
    launch.id='hh3das-launch';
    launch.type='button';
    launch.textContent='👤';
    launch.title='Kéo để di chuyển · Chạm để mở HH3D Accounts';
    launch.setAttribute('aria-label','Mở HH3D Accounts');
    document.body.append(launch);
    const saved=GM_getValue('hh3das_launcher_position_v1',null);
    if(saved && Number.isFinite(saved.left) && Number.isFinite(saved.top)){
      launch.style.left=Math.max(0,Math.min(innerWidth-50,saved.left))+'px';
      launch.style.top=Math.max(0,Math.min(innerHeight-50,saved.top))+'px';
      launch.style.right='auto';
    }
    makeDraggable(launch,launch,'hh3das_launcher_position_v1');
    launch.addEventListener('click',()=>{
      if(launch.dataset.dragged==='1'){launch.dataset.dragged='0';return;}
      panel.style.display='';
      GM_setValue(UI_STATE, 'expanded');
      launch.remove();
    });
    return launch;
  }

  function renderAccounts() {
    const list = $('#hh3das-list');
    if (!list) return;
    list.replaceChildren();
    const accounts = getAccounts();
    if (!accounts.length) {
      const empty = document.createElement('div'); empty.textContent = 'Chưa có tài khoản nào.'; empty.style.color = '#c3c9d1'; list.append(empty);
    }
    accounts.forEach(account => {
      const row = document.createElement('div'); row.className = 'hh3das-account';
      const login = document.createElement('button'); login.className = 'hh3das-login';
      login.textContent = (account.id === activeId ? '✓ ' : '') + account.username;
      login.title = 'Đăng nhập tài khoản này';
      login.addEventListener('click', () => startAccount(account.id));
      const edit = document.createElement('button'); edit.className = 'hh3das-edit'; edit.textContent = 'Sửa';
      edit.addEventListener('click', () => editAccount(account.id));
      const del = document.createElement('button'); del.className = 'hh3das-del'; del.textContent = 'Xóa';
      del.addEventListener('click', () => {
        if (!confirm('Xóa tài khoản ' + account.username + ' khỏi danh sách?')) return;
        saveAccounts(getAccounts().filter(x => x.id !== account.id)); renderAccounts();
      });
      row.append(login, edit, del); list.append(row);
    });
  }

  function clearAccountForm() {
    $('#hh3das-username').value = '';
    $('#hh3das-password').value = '';
    $('#hh3das-editing').value = '';
    $('#hh3das-save').textContent = 'Lưu tài khoản';
  }

  function saveAccountFromForm() {
    const usernameEl = $('#hh3das-username');
    const passwordEl = $('#hh3das-password');
    const editingEl = $('#hh3das-editing');
    const username = usernameEl.value.trim();
    const password = passwordEl.value;
    if (!username) { setStatus('Hãy nhập tên đăng nhập.'); usernameEl.focus(); return; }
    if (!password) { setStatus('Hãy nhập mật khẩu.'); passwordEl.focus(); return; }
    const accounts = getAccounts();
    const editingId = editingEl.value;
    const old = accounts.find(x => x.id === editingId);
    if (old) {
      old.username = username;
      old.password = password;
    } else {
      accounts.push({id:'a_' + Date.now() + '_' + Math.random().toString(36).slice(2,7), username, password, userId:''});
    }
    saveAccounts(accounts);
    clearAccountForm();
    renderAccounts();
    setStatus(old ? 'Đã cập nhật tài khoản: ' + username : 'Đã lưu tài khoản: ' + username);
  }

  function editAccount(id = '') {
    const account = getAccounts().find(x => x.id === id);
    if (!account) return;
    $('#hh3das-username').value = account.username;
    $('#hh3das-password').value = account.password;
    $('#hh3das-editing').value = account.id;
    $('#hh3das-save').textContent = 'Lưu thay đổi';
    $('#hh3das-username').focus();
  }

  async function startAccount(id) {
    if (busy) return;
    const account = getAccounts().find(x => x.id === id);
    if (!account) return;
    if (loggedIn()) {
      const current = currentUserId();
      if (account.userId && current && account.userId === current) {
        activeId = id; renderAccounts(); setStatus('Đang đăng nhập: ' + account.username); return;
      }
      if (account.userId && current && account.userId !== current) {
        // Continue with a verified logout before logging into the selected account.
      }
      GM_setValue(PENDING, {accountId:id, phase:'logout', started:Date.now()});
      setStatus('Đang đăng xuất tài khoản hiện tại…');
      // Ưu tiên bấm đúng liên kết đăng xuất của giao diện HH3D nếu có;
      // nếu trang không render liên kết, dùng URL đăng xuất đã được người dùng xác nhận.
      const logoutLink = Array.from(document.querySelectorAll('a[href]'))
        .find(a => /\/my-account\/user-logout(?:[/?#]|$)/i.test(a.getAttribute('href') || ''));
      if (logoutLink) logoutLink.click();
      else location.assign(LOGOUT_URL);
      return;
    }
    GM_setValue(PENDING, {accountId:id, phase:'login', started:Date.now()});
    await performLogin(account);
  }

  async function performLogin(account) {
    if (busy) return;
    busy = true;
    setStatus('Đang mở biểu mẫu đăng nhập…');
    let form = $('#custom-login-form');
    if (!form) {
      const trigger = $('#custom-open-login-modal');
      if (trigger) trigger.click();
      for (let i=0; i<40 && !form; i++) { await sleep(250); form = $('#custom-login-form'); }
    }
    if (!form) {
      setStatus('Lỗi: Không tìm thấy biểu mẫu đăng nhập.');
      GM_deleteValue(PENDING); busy = false; return;
    }
    const username = $('#custom-username', form);
    const password = $('#custom-password', form);
    const remember = $('#custom-remember', form);
    const submit = $('#custom-login-submit', form);
    const honeypot = $('#custom-login-website', form);
    if (!username || !password || !submit) {
      setStatus('Lỗi: Cấu trúc biểu mẫu đăng nhập đã thay đổi.');
      GM_deleteValue(PENDING); busy = false; return;
    }
    username.value = account.username;
    username.dispatchEvent(new Event('input',{bubbles:true}));
    username.dispatchEvent(new Event('change',{bubbles:true}));
    password.value = account.password;
    password.dispatchEvent(new Event('input',{bubbles:true}));
    password.dispatchEvent(new Event('change',{bubbles:true}));
    if (remember) { remember.checked = true; remember.dispatchEvent(new Event('change',{bubbles:true})); }
    if (honeypot) honeypot.value = '';
    setStatus('Đang đăng nhập ' + account.username + '…');
    submit.click();
    const started = Date.now();
    const timer = setInterval(() => {
      const msg = $('#custom-login-message');
      if (loggedIn()) {
        clearInterval(timer);
        const uid = currentUserId();
        const accounts = getAccounts();
        const target = accounts.find(x => x.id === account.id);
        if (target && target.userId && uid && target.userId !== uid) {
          setStatus('Lỗi: ID tài khoản sau đăng nhập không khớp. Đã dừng.');
          GM_deleteValue(PENDING);
        } else {
          if (target && uid) target.userId = uid;
          saveAccounts(accounts); activeId = account.id; renderAccounts();
          setStatus('Đăng nhập thành công: ' + account.username);
          GM_deleteValue(PENDING);
        }
        busy = false;
      } else if (msg && msg.textContent.trim() && Date.now() - started > 2500) {
        const t = msg.textContent.trim();
        if (/lỗi|sai|thất bại|không đúng|error/i.test(t)) {
          clearInterval(timer); setStatus('Đăng nhập thất bại: ' + t); GM_deleteValue(PENDING); busy = false;
        }
      } else if (Date.now() - started > 20000) {
        clearInterval(timer); setStatus('Không xác minh được đăng nhập sau 20 giây. Hãy kiểm tra trạng thái tài khoản.'); GM_deleteValue(PENDING); busy = false;
      }
    }, 400);
  }

  function switchNext() {
    const accounts = getAccounts();
    if (!accounts.length) { setStatus('Hãy thêm tài khoản trước.'); return; }
    let index = accounts.findIndex(x => x.id === activeId);
    if (index < 0 && loggedIn()) {
      const uid = currentUserId();
      index = accounts.findIndex(x => x.userId && x.userId === uid);
    }
    const next = accounts[(index + 1) % accounts.length];
    startAccount(next.id);
  }

  async function waitForLogout(timeoutMs = 20000) {
    const started = Date.now();
    let loggedOutChecks = 0;
    while (Date.now() - started < timeoutMs) {
      if (!loggedIn()) {
        loggedOutChecks++;
        if (loggedOutChecks >= 3) return true;
      } else {
        loggedOutChecks = 0;
      }
      await sleep(500);
    }
    return false;
  }

  async function resumePending() {
    const pending = GM_getValue(PENDING, null);
    if (!pending) return;
    const account = getAccounts().find(x => x.id === pending.accountId);
    if (!account) { GM_deleteValue(PENDING); return; }
    if (Date.now() - (pending.started || Date.now()) > 120000) {
      GM_deleteValue(PENDING); setStatus('Đã hủy thao tác chuyển tài khoản bị treo quá lâu.'); return;
    }
    if (pending.phase === 'logout') {
      setStatus('Đang chờ xác nhận đăng xuất tài khoản hiện tại…');
      const loggedOut = await waitForLogout(20000);
      if (!loggedOut) {
        setStatus('Lỗi: Chưa xác nhận được đăng xuất sau 20 giây. Chưa đăng nhập tài khoản mới.');
        GM_deleteValue(PENDING); return;
      }
      GM_setValue(PENDING, {...pending, phase:'login'});
      setStatus('Đã đăng xuất. Đang quay về trang chính để mở đăng nhập…');
      // Trang logout có thể không chứa popup đăng nhập; mở trang chủ trước.
      if (location.pathname !== '/' || location.search || location.hash) {
        location.replace(location.origin + '/');
        return;
      }
      await performLogin(account);
    } else if (pending.phase === 'login') {
      if (loggedIn()) {
        const uid = currentUserId();
        if (account.userId && uid && account.userId !== uid) {
          setStatus('Lỗi: Tài khoản đăng nhập không khớp. Đã dừng.');
        } else {
          if (uid) account.userId = uid;
          saveAccounts(getAccounts().map(x => x.id === account.id ? account : x));
          activeId = account.id; setStatus('Đăng nhập thành công: ' + account.username); renderAccounts();
        }
        GM_deleteValue(PENDING);
      } else {
        // Luôn mở popup từ trang chủ, nơi nút mở đăng nhập đã được xác nhận.
        if (location.pathname !== '/' || location.search || location.hash) {
          setStatus('Đang quay về trang chính để mở đăng nhập…');
          location.replace(location.origin + '/');
          return;
        }
        await performLogin(account);
      }
    }
  }

  makePanel();
  if (GM_getValue(UI_STATE, 'expanded') === 'collapsed') {
    const panel = $('#hh3das-panel');
    if (panel) panel.style.display = 'none';
    createLauncher(panel);
  }
  resumePending();
  if (loggedIn()) {
    const uid = currentUserId();
    const match = getAccounts().find(x => x.userId && x.userId === uid);
    if (match) { activeId = match.id; renderAccounts(); setStatus('Đang đăng nhập: ' + match.username); }
  }
})();