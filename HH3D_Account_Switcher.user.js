// ==UserScript==
// @name         HH3D Account Switcher
// @namespace    local.hh3d.account.switcher
// @version      1.0.0
// @description  Lưu và chuyển đổi nhiều tài khoản HH3D ngay trên trình duyệt.
// @match        https://hoathinh3d.id/*
// @match        https://hoathinh3d.pw/*
// @grant        GM_getValue
// @grant        GM_setValue
// @grant        GM_deleteValue
// @run-at       document-idle
// ==/UserScript==

(() => {
  'use strict';

  const KEY_ACCOUNTS = 'hh3d_as_accounts_v1';
  const KEY_POSITION = 'hh3d_as_position_v1';
  const KEY_PENDING = 'hh3d_as_pending_v1';
  const $ = (s, root = document) => root.querySelector(s);
  const sleep = ms => new Promise(resolve => setTimeout(resolve, ms));
  const getAccounts = () => GM_getValue(KEY_ACCOUNTS, []);
  const setAccounts = value => GM_setValue(KEY_ACCOUNTS, value);
  const getUserId = () => {
    const data = window.hh3dData || {};
    return String(data.userId || window.sk_online_users?.current_user_id || '');
  };
  const isLoggedIn = () => {
    const data = window.hh3dData || {};
    return String(data.loggedIn) === '1' || Boolean(getUserId());
  };
  const accountById = id => getAccounts().find(a => a.id === id);
  const setStatus = message => {
    const node = $('#hh3das-status');
    if (node) node.textContent = message;
  };
  const escapeHtml = value => String(value ?? '').replace(/[&<>"']/g, c => ({
    '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'
  })[c]);

  function addStyles() {
    if ($('#hh3das-style')) return;
    const style = document.createElement('style');
    style.id = 'hh3das-style';
    style.textContent = `
      #hh3das{position:fixed;z-index:2147483000;right:18px;bottom:18px;width:290px;background:#fff;color:#222;border:1px solid #bbb;border-radius:10px;box-shadow:0 5px 24px #0003;font:13px Arial,sans-serif}
      #hh3das *{box-sizing:border-box}#hh3das-head{padding:9px 11px;background:#303b50;color:#fff;border-radius:9px 9px 0 0;display:flex;justify-content:space-between;align-items:center;cursor:move;font-weight:bold}
      #hh3das-body{padding:10px;max-height:65vh;overflow:auto}#hh3das button{border:0;border-radius:5px;padding:7px 9px;cursor:pointer;background:#e8edf5;color:#202938}
      #hh3das button.primary{background:#2868c7;color:white}#hh3das button.danger{background:#f8e5e5;color:#9d2020}
      #hh3das input{width:100%;padding:7px;border:1px solid #c9ced8;border-radius:5px;margin:4px 0 8px}
      #hh3das .account{display:flex;gap:5px;align-items:center;padding:6px 0;border-bottom:1px solid #eee}
      #hh3das .account-name{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
      #hh3das .muted{color:#777;font-size:11px}#hh3das .row{display:flex;gap:6px;margin-top:7px}#hh3das .row button{flex:1}
      #hh3das-form{display:none;border-top:1px solid #ddd;margin-top:9px;padding-top:8px}
      #hh3das-status{margin-top:8px;min-height:17px;color:#285b9b;overflow-wrap:anywhere}
      #hh3das-toggle{position:fixed;z-index:2147482999;right:18px;bottom:18px;width:42px;height:42px;border-radius:50%;border:0;background:#303b50;color:#fff;font-size:19px;box-shadow:0 3px 12px #0004;cursor:pointer}
    `;
    document.head.appendChild(style);
  }

  function mountPanel() {
    if ($('#hh3das')) return;
    addStyles();
    const toggle = document.createElement('button');
    toggle.id = 'hh3das-toggle';
    toggle.textContent = '⇄';
    toggle.title = 'HH3D Account Switcher';
    const panel = document.createElement('section');
    panel.id = 'hh3das';
    panel.style.display = 'none';
    panel.innerHTML = `
      <div id="hh3das-head"><span>HH3D Account Switcher</span><button id="hh3das-close" type="button">×</button></div>
      <div id="hh3das-body">
        <div class="muted">Tài khoản được lưu cục bộ trong Tampermonkey.</div>
        <div id="hh3das-list"></div>
        <div class="row"><button id="hh3das-add" type="button">＋ Thêm tài khoản</button><button id="hh3das-next" class="primary" type="button">Chuyển tài khoản tiếp theo</button></div>
        <div id="hh3das-form">
          <b id="hh3das-form-title">Thêm tài khoản</b>
          <input id="hh3das-name" placeholder="Tên hiển thị (tuỳ chọn)">
          <input id="hh3das-user" autocomplete="off" placeholder="Tên đăng nhập">
          <input id="hh3das-pass" type="password" autocomplete="new-password" placeholder="Mật khẩu">
          <div class="row"><button id="hh3das-save" class="primary" type="button">Lưu</button><button id="hh3das-cancel" type="button">Huỷ</button></div>
        </div>
        <div id="hh3das-status" role="status"></div>
      </div>`;
    document.body.append(toggle, panel);

    const pos = GM_getValue(KEY_POSITION, null);
    if (pos && Number.isFinite(pos.left) && Number.isFinite(pos.top)) {
      panel.style.left = pos.left + 'px';
      panel.style.top = pos.top + 'px';
      panel.style.right = 'auto';
      panel.style.bottom = 'auto';
      toggle.style.left = pos.left + 'px';
      toggle.style.top = (pos.top + panel.offsetHeight + 8) + 'px';
      toggle.style.right = 'auto';
      toggle.style.bottom = 'auto';
    }

    toggle.addEventListener('click', () => {
      panel.style.display = panel.style.display === 'none' ? 'block' : 'none';
      toggle.style.display = panel.style.display === 'none' ? 'block' : 'none';
      renderList();
    });
    $('#hh3das-close').addEventListener('click', () => {
      panel.style.display = 'none';
      toggle.style.display = 'block';
    });
    $('#hh3das-add').addEventListener('click', () => openForm());
    $('#hh3das-cancel').addEventListener('click', closeForm);
    $('#hh3das-save').addEventListener('click', saveForm);
    $('#hh3das-next').addEventListener('click', switchNext);
    $('#hh3das-list').addEventListener('click', event => {
      const button = event.target.closest('button[data-action]');
      if (!button) return;
      const account = accountById(button.dataset.id);
      if (!account) return;
      if (button.dataset.action === 'login') selectAccount(account);
      if (button.dataset.action === 'edit') openForm(account);
      if (button.dataset.action === 'delete') {
        if (confirm('Xoá tài khoản ' + account.username + ' khỏi danh sách đã lưu?')) {
          setAccounts(getAccounts().filter(a => a.id !== account.id));
          renderList();
          setStatus('Đã xoá tài khoản khỏi danh sách.');
        }
      }
    });

    let drag = null;
    $('#hh3das-head').addEventListener('pointerdown', event => {
      if (event.target.closest('button')) return;
      const rect = panel.getBoundingClientRect();
      drag = {x:event.clientX,y:event.clientY,left:rect.left,top:rect.top};
      event.currentTarget.setPointerCapture(event.pointerId);
    });
    $('#hh3das-head').addEventListener('pointermove', event => {
      if (!drag) return;
      const left = Math.max(0, Math.min(innerWidth - panel.offsetWidth, drag.left + event.clientX - drag.x));
      const top = Math.max(0, Math.min(innerHeight - 45, drag.top + event.clientY - drag.y));
      panel.style.left = left + 'px'; panel.style.top = top + 'px';
      panel.style.right = 'auto'; panel.style.bottom = 'auto';
    });
    $('#hh3das-head').addEventListener('pointerup', () => {
      if (!drag) return;
      const rect = panel.getBoundingClientRect();
      GM_setValue(KEY_POSITION, {left:rect.left,top:rect.top});
      drag = null;
    });
    renderList();
  }

  function renderList() {
    const list = $('#hh3das-list');
    if (!list) return;
    const accounts = getAccounts();
    if (!accounts.length) {
      list.innerHTML = '<p class="muted">Chưa có tài khoản. Nhấn “Thêm tài khoản” để bắt đầu.</p>';
      return;
    }
    list.innerHTML = accounts.map((a, i) => `
      <div class="account">
        <span class="account-name">${i + 1}. ${escapeHtml(a.name || a.username)}${a.userId ? ' <span class="muted">• đã xác thực</span>' : ''}</span>
        <button type="button" data-action="login" data-id="${escapeHtml(a.id)}">Chọn</button>
        <button type="button" data-action="edit" data-id="${escapeHtml(a.id)}">Sửa</button>
        <button type="button" class="danger" data-action="delete" data-id="${escapeHtml(a.id)}">×</button>
      </div>`).join('');
  }

  let editingId = null;
  function openForm(account = null) {
    editingId = account?.id || null;
    $('#hh3das-form-title').textContent = account ? 'Sửa tài khoản' : 'Thêm tài khoản';
    $('#hh3das-name').value = account?.name || '';
    $('#hh3das-user').value = account?.username || '';
    $('#hh3das-pass').value = account?.password || '';
    $('#hh3das-form').style.display = 'block';
    $('#hh3das-user').focus();
  }
  function closeForm() {
    $('#hh3das-form').style.display = 'none';
    $('#hh3das-pass').value = '';
    editingId = null;
  }
  function saveForm() {
    const name = $('#hh3das-name').value.trim();
    const username = $('#hh3das-user').value.trim();
    const password = $('#hh3das-pass').value;
    if (!username || !password) return setStatus('Vui lòng nhập tên đăng nhập và mật khẩu.');
    const accounts = getAccounts();
    if (accounts.some(a => a.username.toLowerCase() === username.toLowerCase() && a.id !== editingId)) {
      return setStatus('Tên đăng nhập này đã có trong danh sách.');
    }
    if (editingId) {
      const index = accounts.findIndex(a => a.id === editingId);
      if (index >= 0) accounts[index] = {...accounts[index],name,username,password};
    } else {
      accounts.push({id:Date.now().toString(36) + Math.random().toString(36).slice(2,7),name,username,password,userId:''});
    }
    setAccounts(accounts);
    closeForm();
    renderList();
    setStatus('Đã lưu tài khoản trên trình duyệt này.');
  }

  async function waitFor(selector, timeout = 10000) {
    const start = Date.now();
    while (Date.now() - start < timeout) {
      const element = $(selector);
      if (element) return element;
      await sleep(200);
    }
    throw new Error('Không tìm thấy thành phần đăng nhập: ' + selector);
  }

  async function loginAccount(account) {
    if (isLoggedIn()) throw new Error('Trang vẫn đang đăng nhập; không tự ý đăng nhập chồng phiên.');
    const opener = $('#custom-open-login-modal');
    if (opener && !document.body.classList.contains('custom-login-open')) opener.click();
    await waitFor('#custom-login-form');
    await waitFor('#custom-username');
    $('#custom-username').value = account.username;
    $('#custom-username').dispatchEvent(new Event('input',{bubbles:true}));
    $('#custom-username').dispatchEvent(new Event('change',{bubbles:true}));
    $('#custom-password').value = account.password;
    $('#custom-password').dispatchEvent(new Event('input',{bubbles:true}));
    $('#custom-password').dispatchEvent(new Event('change',{bubbles:true}));
    const remember = $('#custom-remember');
    if (remember && !remember.checked) remember.click();
    const honeypot = $('#custom-login-website');
    if (honeypot) honeypot.value = '';
    const submit = $('#custom-login-submit');
    if (!submit) throw new Error('Không tìm thấy nút đăng nhập.');
    submit.click();

    const start = Date.now();
    while (Date.now() - start < 25000) {
      await sleep(500);
      if (isLoggedIn()) {
        const actualId = getUserId();
        if (account.userId && actualId && String(account.userId) !== actualId) {
          GM_deleteValue(KEY_PENDING);
          throw new Error('Tài khoản đăng nhập không khớp ID đã xác thực. Đã dừng chuyển tài khoản.');
        }
        const all = getAccounts();
        const index = all.findIndex(a => a.id === account.id);
        if (index >= 0 && actualId) { all[index].userId = actualId; setAccounts(all); }
        GM_deleteValue(KEY_PENDING);
        setStatus('Đăng nhập thành công: ' + account.username);
        renderList();
        return;
      }
      const message = $('#custom-login-message')?.textContent?.trim();
      if (message && /sai|lỗi|thất bại|không đúng/i.test(message)) {
        GM_deleteValue(KEY_PENDING);
        throw new Error(message);
      }
    }
    GM_deleteValue(KEY_PENDING);
    throw new Error('Quá thời gian chờ xác nhận đăng nhập. Hãy kiểm tra trạng thái tài khoản.');
  }

  async function beginLogin(account) {
    try {
      setStatus('Đang đăng nhập ' + account.username + '…');
      await loginAccount(account);
    } catch (error) {
      setStatus('Lỗi: ' + error.message);
    }
  }

  async function selectAccount(account) {
    if (isLoggedIn()) {
      const currentId = getUserId();
      if (account.userId && currentId && String(account.userId) === currentId) {
        setStatus('Tài khoản này đang đăng nhập.');
        return;
      }
      setStatus('Đang đăng xuất tài khoản hiện tại…');
      GM_setValue(KEY_PENDING, {targetId:account.id,startedAt:Date.now()});
      const logout = $('a[href*="/my-account/user-logout"]');
      if (!logout) {
        GM_deleteValue(KEY_PENDING);
        return setStatus('Không tìm thấy liên kết đăng xuất. Đã dừng để tránh chuyển nhầm tài khoản.');
      }
      location.href = logout.href;
      return;
    }
    await beginLogin(account);
  }

  async function switchNext() {
    const accounts = getAccounts();
    if (!accounts.length) return setStatus('Bạn chưa lưu tài khoản nào.');
    const currentId = getUserId();
    const currentIndex = accounts.findIndex(a => a.userId && currentId && String(a.userId) === currentId);
    const next = accounts[(currentIndex + 1 + accounts.length) % accounts.length];
    await selectAccount(next);
  }

  async function resumePending() {
    const pending = GM_getValue(KEY_PENDING, null);
    if (!pending) return;
    const account = accountById(pending.targetId);
    if (!account) {
      GM_deleteValue(KEY_PENDING);
      return setStatus('Không tìm thấy tài khoản đang chờ chuyển.');
    }
    if (isLoggedIn()) {
      const currentId = getUserId();
      if (account.userId && currentId && String(account.userId) === currentId) {
        GM_deleteValue(KEY_PENDING);
        return setStatus('Đã xác nhận tài khoản ' + account.username + ' đang hoạt động.');
      }
      GM_deleteValue(KEY_PENDING);
      return setStatus('Vẫn còn phiên đăng nhập khác sau khi chuyển trang. Đã dừng, vui lòng kiểm tra thủ công.');
    }
    await beginLogin(account);
  }

  function init() {
    mountPanel();
    resumePending();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init, {once:true});
  else init();
})();