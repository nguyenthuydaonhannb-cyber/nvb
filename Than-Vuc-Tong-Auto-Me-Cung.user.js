// ==UserScript==
// @name         Thần Vực Tông - Auto Mê Cung
// @namespace    local.hh3d.auto.mecung.standalone
// @version      1.1.8
// @description  Thần Vực Tông - Tool tự động Mê Cung HH3D, tự nhận diện domain hoathinh3d với các đuôi khác nhau.
// @include      /^https?:\/\/(?:www\.)?hoathinh3d\.(?:[a-z0-9-]+\.)*[a-z]{2,}\/me-cung(?:\/.*)?(?:[?#].*)?$/i
// @include      *://hoathinh3d.*/me-cung*
// @include      *://www.hoathinh3d.*/me-cung*
// @updateURL    https://raw.githubusercontent.com/nguyenthuydaonhannb-cyber/nvb/main/Than-Vuc-Tong-Auto-Me-Cung.user.js
// @downloadURL  https://raw.githubusercontent.com/nguyenthuydaonhannb-cyber/nvb/main/Than-Vuc-Tong-Auto-Me-Cung.user.js
// @run-at       document-idle
// @grant        unsafeWindow
// ==/UserScript==

/* ================= ĐI MÊ CUNG (tích hợp Auto Mê Cung v1.2.23) ================= */
(() => {
  'use strict';

  // Chỉ chạy trực tiếp trên trang Mê Cung; không nhúng iframe và không chạy nền ở trang khác.
  if (window.self !== window.top) return;
  const IS_MAZE_PAGE = /^\/me-cung(?:\/|$)/i.test(location.pathname);
  if (!IS_MAZE_PAGE) return;
  const AMC_ICON_DATA = 'data:image/jpeg;base64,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';
  const PAGE = typeof unsafeWindow !== 'undefined' ? unsafeWindow : window;
  const API = '/wp-json/me-cung/v1/';
  const STORE_KEY = 'hh3d_auto_me_cung_v1';
  const DEFAULTS = {
    enabled: false,
    targetMembers: 2,
    route: 'nightmare-hard-normal',
    normalTarget: 1,
    earlyKick: true,
    earlyDelay: 5,
    earlyKickEligible: false,
    panelCollapsed: false,
    surrenderMetal: false,
    autoSendLink: false,
    autoLinkRoomCode: '',
    autoLinkCreatedAt: 0,
    autoLinkLastToken: '',
    autoLinkRetryAt: 0,
    autoLinkHandledRequests: [],
    autoLinkPendingRequests: [],
    threadId: '22239',
    endMessageEnabled: false,
    leaveMessage: '',
    joinMessage: 'Đang kéo đạo hữu {name}',
    pinned: [],
    normalCount: 0,
    completedRoomId: null,
    routeIndex: 0,
    waitingForNewCarry: false,
    pendingFloorMode: '',
    pendingChestClaim: null,
    pendingCleanup: false,
    awaitingChestSignal: false,
    awaitingLobbySince: 0,
    nextStartAt: 0,
    nativeBattleStartedAt: 0,
    activeTeamSignature: '',
    resetRouteAfterBattle: false,
    nativeBattleMode: '',
    nativeBattleRoomCode: '',
    nativeBattleStage: 0,
    panelPosition: null,
    iconPosition: null,
    roomLocked: null,
    activeTab: 'control'
  };

  let cfg = loadConfig();
  if (!cfg.uiModeV3) { cfg.panelCollapsed = true; cfg.uiModeV3 = true; localStorage.setItem(STORE_KEY, JSON.stringify(cfg)); }
  let roomChatTimer = null;
  let autoLinkBusy = false;
  let autoLinkCheckBusy = false;
  let roomChatOpen = false;
  let roomChatLastCount = 0;
  let roomChatInitialized = false;
  let roomChatUnread = 0;
  let roomChatSnapshot = '';
  let lastObservedMazeStatus = '';
  let busy = false;
  let stopped = false;
  let timer = null;
  let lastRoomId = null;
  let lastInviteToken = null;
  let lastStatus = null;
  let lastMembers = [];
  let observedRosterRoom = '';
  let observedRoster = null;
  let lastFloorHandled = '';
  let earlyKickTimers = new Map();
  let roomCreatedByTool = false;
  let mcActionToken = '';
  let mcActionTokenFetchedAt = 0;
  let nativeRestNonce = '';
  let lastBossSignature = '';
  let loopStarted = false;
  let manualActionBusy = false;
  let lastNativeClaimKey = '';

  function loadConfig() {
    try {
      const stored = JSON.parse(localStorage.getItem(STORE_KEY) || '{}');
      const saved = { ...DEFAULTS, ...stored };
      saved.earlyKick = saved.earlyKick !== false;
      saved.earlyDelay = Math.max(1, Math.min(120, Number(saved.earlyDelay) || 5));
      saved.panelCollapsed = saved.panelCollapsed === true;
      saved.earlyKickEligible = saved.earlyKickEligible === true;
      saved.autoLinkHandledRequests = Array.isArray(saved.autoLinkHandledRequests) ? saved.autoLinkHandledRequests.map(String).slice(-100) : [];
      saved.autoLinkPendingRequests = Array.isArray(saved.autoLinkPendingRequests) ? saved.autoLinkPendingRequests.filter(x => x && x.message_id != null).slice(-30) : [];
      // Giữ nội dung đã nhập ở v1.0.7 và chuyển sang mẫu tin nhắn khi thành viên rời phòng.
      if (!Object.prototype.hasOwnProperty.call(stored, 'leaveMessage')) saved.leaveMessage = stored.endMessage || '';
      if (!Object.prototype.hasOwnProperty.call(stored, 'joinMessage')) saved.joinMessage = 'Đang kéo đạo hữu {name}';
      delete saved.endMessage;
      // v1.2.7 used a tool-side chest queue; v1.2.8 no longer sends claim requests.
      saved.pendingChestClaim = null;
      return saved;
    } catch (_) { return { ...DEFAULTS }; }
  }
  function saveConfig() {
    localStorage.setItem(STORE_KEY, JSON.stringify(cfg));
    render();
  }
  function esc(s) {
    return String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  }
  const logHistory = [];
  function log(message, type = 'info') {
    const entry = { time: new Date().toLocaleTimeString('vi-VN'), message: String(message), type };
    logHistory.unshift(entry);
    if (logHistory.length > 100) logHistory.length = 100;
    const box = document.querySelector('#amc-log');
    const line = document.createElement('div');
    line.className = `amc-log-${type}`;
    line.textContent = `[${entry.time}] ${entry.message}`;
    if (box) {
      box.prepend(line);
      while (box.children.length > 100) box.lastChild.remove();
    }
    console[type === 'error' ? 'error' : 'log']('[Auto Mê Cung]', message);
  }
  function readHeader(headers, wantedName) {
    if (!headers) return '';
    try {
      if (typeof headers.get === 'function') {
        const value = headers.get(wantedName);
        if (value) return String(value).trim();
      }
    } catch (_) {}
    try {
      if (Array.isArray(headers)) {
        const item = headers.find(x => Array.isArray(x) && String(x[0]).toLowerCase() === wantedName.toLowerCase());
        if (item && item[1]) return String(item[1]).trim();
      } else if (typeof headers === 'object') {
        const key = Object.keys(headers).find(k => k.toLowerCase() === wantedName.toLowerCase());
        if (key && headers[key]) return String(headers[key]).trim();
      }
    } catch (_) {}
    return '';
  }
  function captureNativeNonce(input, init) {
    // Chỉ nhận nonce từ request user-status của game, không đọc/ghi ra ngoài tab.
    try {
      const url = typeof input === 'string' ? input : (input?.url || '');
      if (!/\/wp-json\/me-cung\/v1\/user-status(?:\?|$)/i.test(String(url))) return;
      const n = readHeader(init?.headers, 'X-WP-Nonce') || readHeader(input?.headers, 'X-WP-Nonce');
      if (n) nativeRestNonce = n;
    } catch (_) {}
  }
  function nonce() {
    // HAR thực tế của Better Messages/HH3D cho thấy nonce được nhúng ở
    // hh3dData.restNonce và Better_Messages.nonce trên HTML trang.
    try {
      const candidates = [
        PAGE.hh3dData?.restNonce,
        PAGE.Better_Messages?.nonce,
        PAGE.hh3dPerfV2?.nonce,
        PAGE.getHH3DRestNonce?.()
      ];
      for (const value of candidates) {
        if (typeof value === 'string' && value.trim()) return value.trim();
      }
    } catch (_) {}
    // Dự phòng khi userscript chạy ở isolated world và không đọc được biến global.
    try {
      const extra = document.getElementById('hh3d-main-js-extra')?.textContent || '';
      const match = extra.match(/\brestNonce\s*["']?\s*:\s*["']([^"']+)["']/i);
      if (match?.[1]) return match[1].trim();
    } catch (_) {}
    return nativeRestNonce || '';
  }
  async function getMcActionToken(forceRefresh = false) {
    // Trang chủ không khởi tạo WP.mcToken, nhưng HTML /me-cung có nhúng mcToken.
    // Chỉ giữ token trong bộ nhớ của tab, không ghi vào localStorage hay log.
    const now = Date.now();
    if (!forceRefresh && mcActionToken && now - mcActionTokenFetchedAt < 3 * 60 * 1000) {
      return mcActionToken;
    }
    try {
      const pageToken = PAGE.WP?.mcToken;
      if (!forceRefresh && typeof pageToken === 'string' && pageToken) {
        mcActionToken = pageToken;
        mcActionTokenFetchedAt = now;
        return mcActionToken;
      }
    } catch (_) {}

    const response = await fetch('/me-cung', {
      method: 'GET',
      credentials: 'same-origin',
      cache: 'no-store',
      headers: { 'Accept': 'text/html' }
    });
    if (!response.ok) {
      throw new Error(`Không tải được trang Mê Cung để lấy mã xác thực (HTTP ${response.status}).`);
    }
    const html = await response.text();
    const match = html.match(/\bmcToken\s*:\s*(["'])(.*?)\1/);
    if (!match || !match[2]) {
      throw new Error('Không tìm thấy mcToken trong HTML trang Mê Cung. Hãy đăng nhập lại hoặc tải lại trang.');
    }
    mcActionToken = match[2];
    mcActionTokenFetchedAt = Date.now();
    return mcActionToken;
  }

  async function api(path, method = 'GET', payload) {
    const n = nonce();
    if (!n) throw new Error('Không lấy được REST nonce. Hãy tải lại trang rồi thử lại.');
    const options = {
      method,
      credentials: 'same-origin',
      headers: { 'X-WP-Nonce': n, 'Accept': 'application/json' }
    };
    if (payload !== undefined) {
      options.headers['Content-Type'] = 'application/json';
      options.body = JSON.stringify(payload);
    }
    if (String(method).toUpperCase() !== 'GET') {
      options.headers['X-MC-Action-Token'] = await getMcActionToken();
    }
    let response = await fetch(API + path, options);
    let data;
    try { data = await response.json(); } catch (_) { throw new Error(`API ${path}: phản hồi không phải JSON (HTTP ${response.status})`); }

    // Nếu token cũ hết hạn, lấy token mới và thử lại đúng một lần.
    const authMessage = String(data?.message || data?.error || '');
    if (String(method).toUpperCase() !== 'GET' &&
        (!response.ok || data?.success === false) &&
        /mã xác thực không hợp lệ|action.?token|token.*(hết hạn|không hợp lệ)/i.test(authMessage)) {
      options.headers['X-MC-Action-Token'] = await getMcActionToken(true);
      response = await fetch(API + path, options);
      try { data = await response.json(); } catch (_) { throw new Error(`API ${path}: phản hồi không phải JSON (HTTP ${response.status})`); }
    }

    // Một số endpoint (đặc biệt set-room-mode) trả roster members,
    // trong khi user-status có thể không kèm danh sách này. Lưu roster gần nhất.
    if (Array.isArray(data?.members) && data.members.length) {
      lastMembers = membersOf({ members: data.members });
    }

    if (!response.ok || data?.success === false) {
      const err = new Error(data?.message || data?.error || `API ${path} lỗi HTTP ${response.status}`);
      err.status = response.status;
      err.retryAfter = Math.max(1, Number(data?.retry_after || data?.retryAfter || 0));
      throw err;
    }
    return data;
  }

  function parseNativeRequestBody(body) {
    if (!body) return {};
    try {
      if (typeof body === 'string') return JSON.parse(body);
      if (typeof URLSearchParams !== 'undefined' && body instanceof URLSearchParams) return Object.fromEntries(body.entries());
      if (typeof FormData !== 'undefined' && body instanceof FormData) return Object.fromEntries(body.entries());
      if (typeof body === 'object') {
        if (body.room_code != null) return body;
        if (typeof body.body === 'string') return JSON.parse(body.body);
      }
    } catch (_) {}
    return {};
  }
  async function readFetchRequestBody(input, init) {
    if (init && init.body != null) return init.body;
    try {
      if (input && typeof input.clone === 'function') {
        const req = input.clone();
        const type = String(req.headers?.get('content-type') || '').toLowerCase();
        if (type.includes('application/json') || type.includes('text/plain') || !type) {
          return await req.text();
        }
      }
    } catch (_) {}
    return null;
  }
  function handleNativeChestClaim(data, requestBody = null) {
    try {
      const reward = data?.reward;
      // Endpoint này chuyên nhận rương ải 5: chấp nhận response thành công có object reward,
      // không phụ thuộc giao diện có trả đúng chuỗi reward.label hay không.
      if (data?.success !== true || !reward || typeof reward !== 'object' || Array.isArray(reward)) return;
      // already_got_items chỉ mô tả trạng thái vật phẩm; success:true + reward
      // vẫn là response thành công của endpoint nhận rương ải 5.
      const body = parseNativeRequestBody(requestBody);
      const mode = reward.difficulty_mode || cfg.nativeBattleMode || lastStatus?.difficulty_mode || '';
      const roomCode = String(body.room_code || cfg.nativeBattleRoomCode || lastStatus?.room_code || '');
      if (!mode || !roomCode) {
        log('Đã thấy game nhận rương thành công nhưng thiếu độ khó hoặc mã phòng; giữ khóa an toàn để tránh tính nhầm.', 'error');
        cfg.awaitingChestSignal = true;
        saveConfig();
        return;
      }
      const claimKey = `${roomCode}:${mode}`;
      if (lastNativeClaimKey === claimKey || (cfg.pendingFloorMode === mode && !cfg.awaitingChestSignal)) return;
      lastNativeClaimKey = claimKey;
      cfg.nativeBattleMode = mode;
      cfg.nativeBattleRoomCode = roomCode;
      cfg.pendingChestClaim = null;
      cfg.pendingFloorMode = mode;
      cfg.awaitingChestSignal = false;
      cfg.awaitingLobbySince = 0;
      // Ghi nhận lượt Thường ngay tại response nhận rương thành công.
      // Trước đây handler chỉ đặt pendingFloorMode, khiến normalCount không tăng
      // vì finishFloor() không còn được gọi trong luồng nhận rương native.
      if (mode === 'normal') {
        cfg.normalCount = Math.max(0, Number(cfg.normalCount) || 0) + 1;
        if (cfg.normalCount >= effectiveNormalTarget()) {
          cfg.pendingCleanup = true;
        }
        log(`Đã tính hoàn thành Mê Cung Thường ${cfg.normalCount}/${effectiveNormalTarget()}.`);
      }
      saveConfig();
      log(`Đã bắt được response nhận rương thành công (${modeLabel(mode)}, phòng ${roomCode}${reward.already_got_items === true ? ', vật phẩm đã được nhận trước đó' : ''}). Chờ xác nhận về sảnh để chuyển lượt.`);
    } catch (e) {
      log(`Không xử lý được response nhận rương tự động: ${e.message}`, 'error');
    }
  }

  function nativeEndpointPath(url) {
    try { return new URL(String(url || ''), location.href).pathname; }
    catch (_) { return String(url || '').split('?')[0].split('#')[0]; }
  }
  function recoverNativeChestClaimFromPerformance(s) {
    // Không thể xác minh body success/reward chỉ từ Resource Timing.
    // Chỉ URL claim cũ hoặc HTTP 2xx không chứng minh đã nhận rương;
    // không suy diễn thành công để tránh nhảy qua độ khó.
    return false;
  }

  function installNativeGameObserver(targetPage = PAGE) {
    if (!targetPage) return;
    // Cập nhật callback mỗi lần userscript khởi tạo. Điều này tránh trường hợp
    // cờ observer cũ còn tồn tại nhưng callback lại trỏ tới phiên script trước.
    try { targetPage.__amcNativeChestHandlerV216 = handleNativeChestClaim; } catch (_) {}

    // Theo dõi response do chính trang Mê Cung gửi; không tự gọi attack/claim.
    try {
      if (targetPage.fetch && !targetPage.__amcNativeFetchObservedV216) {
        const originalFetch = targetPage.fetch.bind(PAGE);
        targetPage.fetch = function(input, init) {
          let url = '', method = '';
          try {
            url = typeof input === 'string' ? input : (input?.url || '');
            method = String(init?.method || input?.method || 'GET').toUpperCase();
          } catch (_) {}
          captureNativeNonce(input, init);
          const path = nativeEndpointPath(url);
          const isChestClaim = /\/wp-json\/me-cung\/v1\/claim-boss5-chest\/?$/i.test(path);
          const isUserStatus = /\/wp-json\/me-cung\/v1\/user-status\/?$/i.test(path);
          const requestBodyPromise = isChestClaim ? readFetchRequestBody(input, init) : Promise.resolve(null);
          const promise = originalFetch(input, init);
          if (isChestClaim) {
            log(`Đã phát hiện request nhận rương của game (${method}).`);
            return promise.then(response => {
              try {
                const status = response.status;
                Promise.all([response.clone().json(), requestBodyPromise])
                  .then(([data, body]) => {
                    log(`Response nhận rương: HTTP ${status}, success=${String(data?.success === true)}, có reward=${String(!!data?.reward)}.`);
                    const handler = targetPage.__amcNativeChestHandlerV216;
                    if (typeof handler === 'function') handler(data, body);
                  })
                  .catch(err => log(`Không đọc được response nhận rương: ${err?.message || err}`, 'error'));
              } catch (e) { log(`Lỗi theo dõi response nhận rương: ${e.message}`, 'error'); }
              return response;
            });
          }
          if (isUserStatus) {
            return promise.then(response => {
              try {
                response.clone().json().then(raw => {
                  const data = normalizeStatus(raw);
                  if (data?.status === 'battle') {
                    const incomingMode = data.difficulty_mode || cfg.nativeBattleMode;
                    const incomingRoom = data.room_code || cfg.nativeBattleRoomCode;
                    if (!cfg.nativeBattleStartedAt || incomingMode !== cfg.nativeBattleMode || incomingRoom !== cfg.nativeBattleRoomCode) cfg.nativeBattleStartedAt = Date.now();
                    cfg.nativeBattleMode = incomingMode;
                    cfg.nativeBattleRoomCode = incomingRoom;
                    const st = Number(data.current_stage ?? data.stage ?? data.boss?.stage);
                    if (Number.isFinite(st) && st > 0) cfg.nativeBattleStage = st;
                    if (cfg.nativeBattleStage >= 5) cfg.awaitingChestSignal = true;
                    saveConfig();
                  }
                }).catch(() => {});
              } catch (_) {}
              return response;
            });
          }
          return promise;
        };
        targetPage.__amcNativeFetchObservedV216 = true;
      }
    } catch (e) {
      log(`Không cài được bộ theo dõi fetch của trang game: ${e.message}`, 'error');
    }

    // Bọc XHR độc lập, kể cả khi phiên bản cũ đã từng cài observer.
    try {
      const XHR = targetPage.XMLHttpRequest;
      if (XHR?.prototype && !XHR.prototype.__amcObservedV216) {
        const originalOpen = XHR.prototype.open;
        const originalSend = XHR.prototype.send;
        XHR.prototype.open = function(method, url, ...rest) {
          this.__amcUrlV216 = String(url || '');
          this.__amcMethodV216 = String(method || 'GET').toUpperCase();
          return originalOpen.call(this, method, url, ...rest);
        };
        XHR.prototype.send = function(body) {
          const path = nativeEndpointPath(this.__amcUrlV216 || '');
          if (/\/wp-json\/me-cung\/v1\/claim-boss5-chest\/?$/i.test(path)) {
            log(`Đã phát hiện request nhận rương của game qua XHR (${this.__amcMethodV216 || 'POST'}).`);
            this.addEventListener('load', () => {
              try {
                const data = JSON.parse(this.responseText);
                log(`Response nhận rương: HTTP ${this.status}, success=${String(data?.success === true)}, có reward=${String(!!data?.reward)}.`);
                const handler = targetPage.__amcNativeChestHandlerV216;
                if (typeof handler === 'function') handler(data, body);
              } catch (e) { log(`Không đọc được response XHR nhận rương: ${e.message}`, 'error'); }
            }, { once: true });
          }
          if (/\/wp-json\/me-cung\/v1\/user-status\/?$/i.test(path)) {
            this.addEventListener('load', () => {
              try {
                const data = normalizeStatus(JSON.parse(this.responseText));
                if (data?.status === 'battle') {
                  const incomingMode = data.difficulty_mode || cfg.nativeBattleMode;
                  const incomingRoom = data.room_code || cfg.nativeBattleRoomCode;
                  if (!cfg.nativeBattleStartedAt || incomingMode !== cfg.nativeBattleMode || incomingRoom !== cfg.nativeBattleRoomCode) cfg.nativeBattleStartedAt = Date.now();
                  cfg.nativeBattleMode = incomingMode;
                  cfg.nativeBattleRoomCode = incomingRoom;
                  const st = Number(data.current_stage ?? data.stage ?? data.boss?.stage);
                  if (Number.isFinite(st) && st > 0) cfg.nativeBattleStage = st;
                  if (cfg.nativeBattleStage >= 5) cfg.awaitingChestSignal = true;
                  saveConfig();
                }
              } catch (_) {}
            }, { once: true });
          }
          return originalSend.call(this, body);
        };
        XHR.prototype.__amcObservedV216 = true;
      }
    } catch (e) {
      log(`Không cài được bộ theo dõi XHR của trang game: ${e.message}`, 'error');
    }
  }

  async function chatSend(message) {
    const thread = String(cfg.threadId || '').trim();
    if (!thread) throw new Error('Chưa nhập ID cuộc trò chuyện Tông Môn.');
    const n = nonce();
    const url = `/wp-json/better-messages/v1/thread/${encodeURIComponent(thread)}/send?nocache=${Date.now()}`;
    const payload = { include_update: 1, message, temp_id: `tmp_${thread}_${Math.random().toString(36).slice(2)}` };
    const response = await fetch(url, {
      method: 'POST', credentials: 'same-origin',
      headers: { 'X-WP-Nonce': n, 'Content-Type': 'application/json', 'Accept': 'application/json' },
      body: JSON.stringify(payload)
    });
    const data = await response.json().catch(() => ({}));
    if (!response.ok || data?.result === false) throw new Error(data?.message || `Gửi link thất bại (HTTP ${response.status})`);
    return data;
  }
  function getRoomLink(s) {
    if (!s?.invite_token) throw new Error('API chưa trả invite_token cho phòng.');
    return `${location.origin}/me-cung?invite=${encodeURIComponent(s.invite_token)}`;
  }

  function roomLockState(s) {
    const candidates = [s?.is_locked, s?.room_locked, s?.locked, s?.room?.is_locked, s?.data?.is_locked, s?.data?.room?.is_locked];
    const value = candidates.find(v => v !== undefined && v !== null);
    if (value !== undefined) return value === true || value === 1 || value === '1' || value === 'true';
    const nativeButton = document.querySelector('#btn-lock-room');
    const label = String(nativeButton?.textContent || '').toLowerCase();
    if (label.includes('mở phòng')) return true;
    if (label.includes('khóa phòng')) return false;
    return typeof cfg.roomLocked === 'boolean' ? cfg.roomLocked : null;
  }

  async function waitForRoomLockState(desired, roomCode) {
    for (let i = 0; i < 8; i++) {
      await new Promise(resolve => setTimeout(resolve, 650));
      const fresh = normalizeStatus(await api('user-status'));
      if (!fresh?.in_room || String(fresh.room_code || '') !== String(roomCode)) {
        throw new Error('Phòng đã thay đổi trong lúc làm mới link; đã dừng thao tác.');
      }
      lastStatus = fresh;
      lastInviteToken = fresh.invite_token || lastInviteToken;
      render();
      if (roomLockState(fresh) === desired) {
        cfg.roomLocked = desired;
        saveConfig();
        return fresh;
      }
    }
    throw new Error(desired ? 'Chưa xác nhận được phòng đã khóa lại.' : 'Chưa xác nhận được phòng đã mở khóa.');
  }

  async function setRoomLockForAutoLink(desired, roomCode) {
    const fresh = normalizeStatus(await api('user-status'));
    if (!fresh?.in_room || String(fresh.room_code || '') !== String(roomCode)) {
      throw new Error('Không còn ở đúng phòng cần làm mới link.');
    }
    const current = roomLockState(fresh);
    if (current === desired) return fresh;
    const nativeLockButton = document.querySelector('#btn-lock-room');
    if (typeof PAGE.toggleRoomLock === 'function') await PAGE.toggleRoomLock();
    else if (nativeLockButton) nativeLockButton.click();
    else throw new Error('Không tìm thấy nút khóa/mở phòng của trang.');
    return await waitForRoomLockState(desired, roomCode);
  }

  async function sendAutoRoomLink(s, token) {
    if (!token) throw new Error('API chưa trả invite_token cho link phòng mới.');
    const roomCode = String(s?.room_code || cfg.autoLinkRoomCode || '');
    const link = getRoomLink({ invite_token: token });
    await chatSend(`Cùng nhau vượt ải Mê Cung các đạo hữu ơi:<br/>Phòng ${roomCode}<br/>${link}`);
    cfg.autoLinkLastToken = String(token);
    saveConfig();
    log(`Đã gửi link phòng ${roomCode} vào Tông Môn.`);
  }

  const AUTO_LINK_LIFETIME_MS = 60 * 60 * 1000;
  const bmWatcherStartedAt = Date.now();
  let bmWatcherInstalled = false;
  let bmRequestBusy = false;
  let bmPollBusy = false;
  let bmPollInitialized = false;
  let bmLastMessageId = 0;
  let bmPollLastErrorAt = 0;
  const bmKnownMessageIds = new Set();
  const bmSeenRequestIds = new Set();

  function betterMessageTime(message) {
    const raw = Number(message?.created_at);
    if (Number.isFinite(raw) && raw > 1e12) return raw / 10;
    if (Number.isFinite(raw) && raw > 1e9) return raw * 1000;
    const parsed = Date.parse(message?.date_sent || '');
    return Number.isFinite(parsed) ? parsed : 0;
  }
  function isXinLinkMessage(message) {
    const plain = String(message?.message || '').replace(/<[^>]*>/g, ' ').replace(/&nbsp;/gi, ' ').trim();
    return /^xin\s+link$/i.test(plain);
  }
  function rememberHandledLinkRequest(id) {
    const key = String(id);
    const list = Array.isArray(cfg.autoLinkHandledRequests) ? cfg.autoLinkHandledRequests.map(String) : [];
    if (!list.includes(key)) list.push(key);
    cfg.autoLinkHandledRequests = list.slice(-100);
  }
  function queueXinLinkRequests(messages) {
    if (!cfg.autoSendLink || !Array.isArray(messages)) return;
    const thread = String(cfg.threadId || '22239');
    const selfUid = uidKey(currentAccountUid(lastStatus || {}));
    let changed = false;
    for (const message of messages) {
      if (!message || String(message.thread_id || '') !== thread || !isXinLinkMessage(message)) continue;
      const id = String(message.message_id || '');
      if (!id || bmSeenRequestIds.has(id)) continue;
      bmSeenRequestIds.add(id);
      if (selfUid && String(message.sender_id || '') === selfUid) continue;
      if (betterMessageTime(message) < bmWatcherStartedAt - 3000) continue;
      const handled = (cfg.autoLinkHandledRequests || []).map(String).includes(id);
      const pending = (cfg.autoLinkPendingRequests || []).some(x => String(x.message_id) === id);
      if (!handled && !pending) {
        cfg.autoLinkPendingRequests = [...(cfg.autoLinkPendingRequests || []), {
          message_id: id, thread_id: thread, sender_id: String(message.sender_id || ''),
          created_at: message.created_at || 0, date_sent: message.date_sent || ''
        }].slice(-30);
        changed = true;
        log('Đã nhận yêu cầu Xin link từ Tông Môn; đang kiểm tra thời hạn link.');
      }
    }
    if (changed) saveConfig();
    if (cfg.autoLinkPendingRequests?.length) processPendingXinLinkRequests().catch(e => log('Lỗi xử lý yêu cầu Xin link: ' + e.message, 'error'));
  }

  function installBetterMessagesWatcher() {
    if (bmWatcherInstalled || !PAGE || typeof PAGE.fetch !== 'function') return;
    bmWatcherInstalled = true;
    const originalFetch = PAGE.fetch.bind(PAGE);
    PAGE.fetch = async function(...args) {
      const response = await originalFetch(...args);
      try {
        const input = args[0];
        const rawUrl = typeof input === 'string' ? input : (input?.url || '');
        const parsed = new URL(rawUrl, location.origin);
        const threadPrefix = '/wp-json/better-messages/v1/thread/';
        const threadPath = parsed.pathname.startsWith(threadPrefix) ? parsed.pathname.slice(threadPrefix.length) : '';
        const isThreadRead = !!threadPath && !threadPath.includes('/') && threadPath === String(cfg.threadId || '22239');
        const isLazyPool = parsed.pathname.endsWith('/wp-json/better-messages/v1/lazyPool');
        if (isThreadRead || isLazyPool) {
          response.clone().json().then(data => {
            const messages = Array.isArray(data?.messages) ? data.messages : [];
            queueXinLinkRequests(isThreadRead ? messages : messages.filter(m => String(m?.thread_id || '') === String(cfg.threadId || '22239')));
          }).catch(() => {});
        }
      } catch (_) {}
      return response;
    };
  }

  // Chủ động đọc tin nhắn Tông Môn theo đúng request ghi nhận trong HAR:
  // POST /wp-json/better-messages/v1/thread/{thread_id}
  // body: { messages: [các message_id đã có ở local DB] }.
  async function pollBetterMessages() {
    if (!cfg.autoSendLink || bmPollBusy) return;
    const thread = String(cfg.threadId || '22239').trim();
    const n = nonce();
    if (!thread || !n) return;
    bmPollBusy = true;
    try {
      const url = `/wp-json/better-messages/v1/thread/${encodeURIComponent(thread)}?nocache=${Date.now()}`;
      const payload = { messages: Array.from(bmKnownMessageIds).slice(-200) };
      const response = await fetch(url, {
        method: 'POST',
        credentials: 'same-origin',
        cache: 'no-store',
        headers: {
          'X-WP-Nonce': n,
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify(payload)
      });
      const data = await response.json().catch(() => ({}));
      if (!response.ok || data?.code || data?.success === false) {
        throw new Error(data?.message || data?.data?.message || `HTTP ${response.status}`);
      }
      const messages = Array.isArray(data?.messages) ? data.messages :
        (Array.isArray(data?.data?.messages) ? data.data.messages : []);
      if (!Array.isArray(data?.messages) && !Array.isArray(data?.data?.messages)) {
        throw new Error('Response Better Messages không có danh sách messages như HAR.');
      }
      if (messages.length) {
        queueXinLinkRequests(messages);
        for (const item of messages) {
          const id = Number(item?.message_id);
          if (Number.isSafeInteger(id) && id > 0) bmKnownMessageIds.add(id);
        }
        const maxId = messages.reduce((max, item) => Math.max(max, Number(item?.message_id) || 0), bmLastMessageId);
        if (maxId > bmLastMessageId) bmLastMessageId = maxId;
        // Giới hạn bộ nhớ local theo cấu hình Better Messages (200 tin/đoạn chat).
        while (bmKnownMessageIds.size > 200) bmKnownMessageIds.delete(bmKnownMessageIds.values().next().value);
      }
      bmPollInitialized = true;
      bmPollLastErrorAt = 0;
    } catch (e) {
      if (Date.now() - bmPollLastErrorAt > 60000) {
        bmPollLastErrorAt = Date.now();
        log('Chưa đọc được tin nhắn Tông Môn: ' + (e?.message || e), 'error');
      }
    } finally {
      bmPollBusy = false;
    }
  }

  async function refreshRoomInviteLinkForRequest(s) {
    if (!s?.in_room || String(s.room_code || '') !== String(cfg.autoLinkRoomCode || '')) {
      throw new Error('Tài khoản không còn ở đúng phòng đã tạo link.');
    }
    if (!isWaiting(s)) return false;
    const oldToken = String(s.invite_token || cfg.autoLinkLastToken || '');
    const lockState = roomLockState(s);
    if (lockState === null) throw new Error('Không xác định được trạng thái khóa phòng; chưa làm mới link.');
    if (lockState) await setRoomLockForAutoLink(false, cfg.autoLinkRoomCode);
    const afterLock = await setRoomLockForAutoLink(true, cfg.autoLinkRoomCode);
    let newToken = String(afterLock.invite_token || '');
    for (let i = 0; (!newToken || newToken === oldToken) && i < 6; i++) {
      await new Promise(resolve => setTimeout(resolve, 800));
      const check = normalizeStatus(await api('user-status'));
      if (!check?.in_room || String(check.room_code || '') !== String(cfg.autoLinkRoomCode)) {
        throw new Error('Phòng đã thay đổi trong lúc tạo link mới.');
      }
      newToken = String(check.invite_token || '');
      lastStatus = check;
      render();
    }
    if (!newToken || newToken === oldToken) throw new Error('Đã khóa lại phòng nhưng invite_token chưa thay đổi; không gửi link cũ.');
    cfg.autoLinkCreatedAt = Date.now();
    cfg.autoLinkLastToken = newToken;
    cfg.autoLinkRetryAt = 0;
    saveConfig();
    await sendAutoRoomLink({ ...afterLock, room_code: cfg.autoLinkRoomCode }, newToken);
    log('Link đã hết hạn; đã tạo link mới theo yêu cầu Xin link và bắt đầu lại mốc 1 giờ.');
    return true;
  }

  async function replyToXinLinkRequest() {
    const s = normalizeStatus(await api('user-status'));
    lastStatus = s;
    lastRoomId = s.room_id || lastRoomId;
    lastInviteToken = s.invite_token || lastInviteToken;
    render();
    if (!s?.in_room || !cfg.autoLinkRoomCode || String(s.room_code || '') !== String(cfg.autoLinkRoomCode)) {
      throw new Error('Hiện không còn ở đúng phòng đã bật Tự gửi link đến Tông Môn.');
    }
    const createdAt = Number(cfg.autoLinkCreatedAt) || 0;
    const expired = !createdAt || Date.now() - createdAt >= AUTO_LINK_LIFETIME_MS;
    if (!expired) {
      const token = String(s.invite_token || cfg.autoLinkLastToken || '');
      if (!token) throw new Error('Chưa lấy được invite_token hiện tại.');
      await sendAutoRoomLink(s, token);
      log('Link vẫn còn hạn; đã gửi lại link hiện tại theo yêu cầu Xin link.');
      return true;
    }
    if (!isWaiting(s)) return false;
    if (autoLinkBusy || autoLinkCheckBusy || manualActionBusy || busy) return false;
    autoLinkBusy = true;
    autoLinkCheckBusy = true;
    manualActionBusy = true;
    render();
    try {
      const latest = normalizeStatus(await api('user-status'));
      if (!latest?.in_room || String(latest.room_code || '') !== String(cfg.autoLinkRoomCode) || !isWaiting(latest)) return false;
      await refreshRoomInviteLinkForRequest(latest);
      return true;
    } finally {
      autoLinkBusy = false;
      autoLinkCheckBusy = false;
      manualActionBusy = false;
      render();
      if (cfg.enabled) scheduleNext(1200);
    }
  }

  async function processPendingXinLinkRequests() {
    if (bmRequestBusy || !cfg.autoSendLink || !Array.isArray(cfg.autoLinkPendingRequests) || !cfg.autoLinkPendingRequests.length) return;
    bmRequestBusy = true;
    try {
      for (const request of [...cfg.autoLinkPendingRequests]) {
        if (autoLinkBusy || autoLinkCheckBusy || manualActionBusy || busy) break;
        try {
          const sent = await replyToXinLinkRequest();
          if (!sent) break;
          cfg.autoLinkPendingRequests = (cfg.autoLinkPendingRequests || []).filter(x => String(x.message_id) !== String(request.message_id));
          rememberHandledLinkRequest(request.message_id);
          saveConfig();
        } catch (e) {
          log('Chưa xử lý được yêu cầu Xin link: ' + e.message, 'error');
          break;
        }
      }
    } finally {
      bmRequestBusy = false;
    }
  }

  function normalizeStatus(raw) {
    let s = raw && typeof raw === 'object' ? raw : {};
    // user-status có bản trả {success:true,data:{...}}; chuẩn hóa trước khi
    // kiểm tra status/in_room/room_code để vòng tự động không đọc nhầm lớp bọc.
    if (s.data && typeof s.data === 'object' &&
        (s.data.status != null || s.data.room_id != null || s.data.room_code != null || s.data.in_room != null)) {
      s = { ...s, ...s.data };
    }
    if (s.room && typeof s.room === 'object') {
      const outerMembers = s.members;
      s = { ...s, ...s.room };
      if (!Array.isArray(s.members) && Array.isArray(outerMembers)) s.members = outerMembers;
    }
    return s;
  }

  function membersOf(s) {
    // Các phiên bản API có thể trả roster trực tiếp hoặc lồng trong room/data.
    const candidates = [
      s?.members, s?.room?.members, s?.data?.members, s?.data?.room?.members,
      s?.team?.members, s?.data?.team?.members, s?.participants, s?.data?.participants,
      s?.users, s?.data?.users
    ];
    // Ưu tiên danh sách có dữ liệu; nếu user-status không trả members,
    // dùng roster đã nhận từ endpoint khác trong cùng phiên/phòng.
    const list = candidates.find(x => Array.isArray(x) && x.length) ||
      candidates.find(Array.isArray) || lastMembers;
    return list.map(m => {
      if (!m || typeof m !== 'object') return null;
      const uid = m.user_id ?? m.uid ?? m.userId ?? m.id ?? m.member_id;
      if (uid == null) return null;
      return {
        ...m,
        user_id: String(uid),
        display_name: m.display_name ?? m.name ?? m.username ?? m.user_name ?? `Thành viên ${uid}`,
        is_ready: m.is_ready ?? m.ready ?? m.isReady ?? m.ready_status ?? 0,
        is_dead: m.is_dead ?? m.dead ?? m.isDead ?? 0,
        ngu_hanh: m.ngu_hanh ?? m.element ?? m.element_name
      };
    }).filter(Boolean);
  }
  function hasMemberRosterData(s) {
    return [
      s?.members, s?.room?.members, s?.data?.members, s?.data?.room?.members,
      s?.team?.members, s?.data?.team?.members, s?.participants, s?.data?.participants,
      s?.users, s?.data?.users
    ].some(Array.isArray);
  }
  async function observeMemberChanges(s) {
    if (!cfg.endMessageEnabled) {
      observedRoster = null;
      observedRosterRoom = '';
      return;
    }
    if (!s?.in_room || !s?.room_code || !hasMemberRosterData(s)) {
      if (!s?.in_room) { observedRoster = null; observedRosterRoom = ''; }
      return;
    }
    const roomCode = String(s.room_code);
    const members = membersOf(s);
    // Bỏ qua roster rỗng bất thường để tránh báo nhầm toàn bộ thành viên vừa rời phòng.
    if (!members.length && observedRoster && observedRoster.size) return;
    const current = new Map();
    for (const member of members) {
      const uid = uidKey(member.user_id);
      if (!uid) continue;
      current.set(uid, {
        name: String(member.display_name || uid),
        host: isHost(member, s),
        pinned: isPinned(uid)
      });
    }
    // Lần đầu vào phòng hoặc đổi phòng chỉ tạo mốc so sánh, không gửi tin hàng loạt.
    if (observedRoster === null || observedRosterRoom !== roomCode) {
      observedRoster = current;
      observedRosterRoom = roomCode;
      return;
    }
    const previous = observedRoster;
    // Cập nhật snapshot trước khi gửi để tránh gửi lặp nếu request chat bị chậm/lỗi.
    observedRoster = current;
    const messages = [];
    const leaveText = String(cfg.leaveMessage || '').trim();
    const joinTemplate = String(cfg.joinMessage || '').trim();
    for (const [uid, oldMember] of previous) {
      if (!current.has(uid) && !oldMember.host && !oldMember.pinned && leaveText) {
        messages.push({ kind: 'rời phòng', text: leaveText, name: oldMember.name });
      }
    }
    for (const [uid, newMember] of current) {
      if (!previous.has(uid) && !newMember.host && !newMember.pinned && joinTemplate) {
        const text = joinTemplate.replace(/\{name\}/gi, newMember.name);
        messages.push({ kind: 'vào phòng', text, name: newMember.name });
      }
    }
    for (const item of messages) {
      try {
        await chatSend(item.text);
        log(item.kind === 'rời phòng'
          ? `Đã gửi tin Tông Môn khi ${item.name} rời phòng.`
          : `Đã gửi tin Tông Môn khi ${item.name} vào phòng.`);
      } catch (e) {
        log(`Không gửi được tin Tông Môn khi thành viên ${item.kind}: ${e.message}`, 'error');
      }
    }
  }
  // Lấy UID của tài khoản đang đăng nhập từ các biến thể user-status.
  // Một số bản API chỉ trả host_uid và không trả current_user_id; khi đó
  // để trống thay vì gây ReferenceError làm dừng toàn bộ bước trục xuất.
  function currentAccountUid(s) {
    const candidates = [
      s?.current_user_id, s?.current_uid, s?.user_id, s?.uid,
      s?.me?.user_id, s?.me?.id, s?.user?.user_id, s?.user?.id,
      s?.current_user?.user_id, s?.current_user?.id,
      s?.data?.current_user_id, s?.data?.user_id, s?.data?.uid,
      s?.data?.me?.user_id, s?.data?.me?.id,
      PAGE?.HH3D_USER?.ID, PAGE?.hh3dUser?.id
    ];
    const found = candidates.find(v => v !== undefined && v !== null && String(v).trim() !== "");
    return found == null ? "" : String(found).trim();
  }
  function isPinned(uid) { return cfg.pinned.map(String).includes(String(uid)); }
  function uidKey(value) {
    return value == null ? '' : String(value).trim();
  }
  function isHost(m, s) {
    const memberUid = uidKey(m?.user_id);
    const hostUid = uidKey(s?.host_uid);
    const selfUid = uidKey(currentAccountUid(s));
    // Bảo vệ cả UID chủ phòng từ API lẫn UID tài khoản đang chạy userscript.
    return !!memberUid && ((!!hostUid && memberUid === hostUid) || (!!selfUid && memberUid === selfUid));
  }
  function unpinnedMembers(s) {
    return membersOf(s).filter(m => !isHost(m, s) && !isPinned(m.user_id));
  }
  function isWaiting(s) {
    const status = String(s?.status || '').toLowerCase();
    return ['waiting', 'lobby', 'idle'].includes(status);
  }
  function routeModes() {
    if (cfg.route === 'hard-normal') return ['hard', 'normal'];
    if (cfg.route === 'normal-only') return ['normal'];
    return ['nightmare', 'hard', 'normal'];
  }
  function effectiveNormalTarget() {
    const base = Math.max(1, Number(cfg.normalTarget) || 1);
    const extra = cfg.route === 'hard-normal' ? 3 : (cfg.route === 'normal-only' ? 4 : 0);
    return base + extra;
  }
  function modeLabel(mode) {
    return ({ nightmare: 'Ác Mộng', hard: 'Khó', normal: 'Thường' })[mode] || mode;
  }
  function currentModeIndex() {
    const modes = routeModes();
    return Math.max(0, Math.min(Number(cfg.routeIndex) || 0, modes.length - 1));
  }
  function pick(obj, keys) {
    for (const key of keys) if (obj && obj[key] !== undefined && obj[key] !== null && obj[key] !== '') return obj[key];
    return null;
  }
  function bossInfo(s) {
    const b = s?.boss || s?.current_boss || s?.boss_info || {};
    const stage = pick(s, ['current_stage','stage','floor_stage']) ?? pick(b, ['stage','current_stage']);
    const name = pick(b, ['name','boss_name','title']) || 'Chưa rõ';
    const element = pick(b, ['element','ngu_hanh','element_type','system','element_name']) || 'Chưa rõ';
    const hp = pick(b, ['hp','current_hp','health','current_health','boss_hp']);
    const maxHp = pick(b, ['max_hp','hp_max','maxHealth','total_hp','boss_max_hp','health_max']);
    return { stage, name, element, hp, maxHp };
  }
  function fmtNum(v) {
    const n = Number(v);
    return Number.isFinite(n) ? n.toLocaleString('vi-VN') : '—';
  }
  function safeStatus(s) {
    const members = membersOf(s);
    return `${s?.status || 'không rõ'} · ${members.length} thành viên · ${modeLabel(s?.difficulty_mode || '')} · Thường ${cfg.normalCount}/${effectiveNormalTarget()}`;
  }
  function readRoomLocked(s) {
    const state = roomLockState(s);
    return state === null ? true : state;
  }
  function updateRoomLockButton() {
    const button = document.querySelector('#amc-lock-room');
    if (!button) return;
    const locked = readRoomLocked(lastStatus || {});
    button.textContent = locked ? 'MỞ PHÒNG' : 'KHÓA PHÒNG';
    button.classList.toggle('active', locked);
    button.disabled = !IS_MAZE_PAGE || !lastStatus?.in_room || manualActionBusy || busy;
  }
  async function toggleRoomLock() {
    if (manualActionBusy || busy) return;
    const nativeLockButton = document.querySelector('#btn-lock-room');
    if (typeof PAGE.toggleRoomLock !== 'function' && !nativeLockButton) {
      log('Không tìm thấy chức năng khóa/mở phòng gốc của trang. Hãy tải lại trang Mê Cung.', 'error');
      return;
    }
    const wasLocked = readRoomLocked(lastStatus || {});
    try {
      manualActionBusy = true;
      render();
      if (typeof PAGE.toggleRoomLock === 'function') await PAGE.toggleRoomLock();
      else nativeLockButton.click();
      await new Promise(resolve => setTimeout(resolve, 700));
      let fresh = null;
      try { fresh = normalizeStatus(await api('user-status')); } catch (_) {}
      if (fresh) lastStatus = fresh;
      const reported = [fresh?.is_locked, fresh?.room_locked, fresh?.locked, fresh?.room?.is_locked, fresh?.data?.is_locked, fresh?.data?.room?.is_locked].find(v => v !== undefined && v !== null);
      const nativeLabel = String(nativeLockButton?.textContent || '').toLowerCase();
      const domState = nativeLabel.includes('mở phòng') ? true : (nativeLabel.includes('khóa phòng') ? false : null);
      cfg.roomLocked = reported === undefined ? (domState === null ? !wasLocked : domState) : (reported === true || reported === 1 || reported === '1' || reported === 'true');
      let freshToken = String(fresh?.invite_token || '');
      const manualRelock = cfg.autoSendLink && fresh?.in_room && fresh.room_code &&
        String(fresh.room_code) === String(cfg.autoLinkRoomCode || fresh.room_code) &&
        wasLocked === false && cfg.roomLocked === true;
      if (manualRelock) {
        const previousToken = String(cfg.autoLinkLastToken || '');
        for (let i = 0; i < 5 && (!freshToken || freshToken === previousToken); i++) {
          await new Promise(resolve => setTimeout(resolve, 500));
          fresh = normalizeStatus(await api('user-status'));
          lastStatus = fresh;
          freshToken = String(fresh?.invite_token || '');
        }
        if (freshToken && freshToken !== previousToken) {
          cfg.autoLinkRoomCode = String(fresh.room_code);
          cfg.autoLinkLastToken = freshToken;
          cfg.autoLinkCreatedAt = Date.now();
          cfg.autoLinkRetryAt = 0;
          log('Đã tạo link mới bằng thao tác mở rồi khóa phòng thủ công; bắt đầu lại mốc 1 giờ.');
        }
      }
      saveConfig();
      log(cfg.roomLocked ? 'Đã khóa phòng.' : 'Đã mở phòng.');
    } catch (e) {
      log(`Không thể đổi trạng thái phòng: ${e?.message || e}`, 'error');
    } finally {
      manualActionBusy = false;
      render();
      if (cfg.enabled) scheduleNext(1200);
    }
  }
  function getNativeMazeWindow() { return PAGE; }
  function getNativeMazeDocument() { return document; }
  function syncRoomChat() {
    const panel = document.querySelector('#amc-room-chat');
    const doc = getNativeMazeDocument();
    const source = doc?.querySelector('#mc-chat-messages');
    if (!source) return;
    const children = [...source.children];
    const count = children.length;
    if (roomChatInitialized && count > roomChatLastCount && !roomChatOpen) roomChatUnread += count - roomChatLastCount;
    roomChatInitialized = true;
    roomChatLastCount = count;
    const snapshot = children.map(el => (el.innerText || el.textContent || '').trim()).filter(Boolean).join('\n');
    if (snapshot !== roomChatSnapshot) {
      roomChatSnapshot = snapshot;
      const output = panel?.querySelector('#amc-room-chat-history');
      if (output) { output.textContent = snapshot || 'Chưa có tin nhắn trong phòng.'; output.scrollTop = output.scrollHeight; }
    }
    const badge = document.querySelector('#amc-chat-unread');
    if (badge) { badge.textContent = roomChatUnread > 99 ? '99+' : String(roomChatUnread); badge.hidden = roomChatUnread <= 0; }
  }
  function toggleRoomChat(force) {
    roomChatOpen = typeof force === 'boolean' ? force : !roomChatOpen;
    const chat = document.querySelector('#amc-room-chat');
    if (chat) chat.hidden = !roomChatOpen;
    if (roomChatOpen) {
      roomChatUnread = 0;
      syncRoomChat();
      const input = chat?.querySelector('#amc-room-chat-input');
      input?.focus();
    }
    const badge = document.querySelector('#amc-chat-unread');
    if (badge) badge.hidden = roomChatUnread <= 0;
  }
  function sendRoomChat() {
    const chat = document.querySelector('#amc-room-chat');
    const input = chat?.querySelector('#amc-room-chat-input');
    const message = String(input?.value || '').trim();
    if (!message) return;
    if (!lastStatus?.in_room || !lastStatus?.room_code) {
      log('Tài khoản chưa ở trong phòng Mê Cung nên chưa thể gửi chat phòng.', 'error');
      return;
    }
    const nativeWin = getNativeMazeWindow();
    const nativeDoc = getNativeMazeDocument();
    const nativeInput = nativeDoc?.querySelector('#mc-chat-input');
    if (!nativeInput || typeof nativeWin?.sendChatMsg !== 'function') {
      log('Chưa kết nối được chat phòng gốc. Hãy mở trang Mê Cung và chờ chat tải xong rồi thử lại.', 'error');
      return;
    }
    try {
      nativeInput.value = message;
      nativeInput.dispatchEvent(new Event('input', { bubbles: true }));
      nativeWin.sendChatMsg();
      input.value = '';
      setTimeout(syncRoomChat, 250);
    } catch (e) {
      log(`Gửi chat phòng thất bại: ${e?.message || e}`, 'error');
    }
  }
  function render() {
    const panel = document.querySelector('#amc-panel');
    if (!panel) return;
    const pinned = new Set(cfg.pinned.map(String));
    const statusEl = panel.querySelector('#amc-status');
    if (statusEl) statusEl.textContent = lastStatus ? (safeStatus(lastStatus) + '') : 'Chưa đọc trạng thái phòng';
    const state = String(lastStatus?.status || '').toLowerCase();
    const battle = state === 'battle';
    panel.querySelector('#amc-surrender').disabled = !battle || manualActionBusy;
    panel.querySelector('#amc-disband').disabled = !lastStatus?.in_room || manualActionBusy;
    updateRoomLockButton();
    const auto = panel.querySelector('#amc-auto');
    auto.textContent = cfg.enabled ? 'ĐANG CHẠY' : 'BẮT ĐẦU';
    auto.classList.toggle('active', cfg.enabled);
    const stopButton = panel.querySelector('#amc-stop');
    if (stopButton) stopButton.disabled = !cfg.enabled;
    const ms = membersOf(lastStatus || {});
    panel.querySelector('#amc-members').innerHTML = ms.length ? ms.map(m => {
      const uid = String(m.user_id), checked = pinned.has(uid) ? 'checked' : '';
      const host = String(m.user_id) === String(lastStatus?.host_uid ?? lastStatus?.host_id ?? '');
      const element = m.ngu_hanh ? ` · ${esc(m.ngu_hanh)}` : '';
      const power = m.power != null ? ` · Lực chiến ${fmtNum(m.power)}` : '';
      const hp = m.hp != null ? ` · HP ${fmtNum(m.hp)}${m.hp_max != null ? `/${fmtNum(m.hp_max)}` : ''}` : '';
      const state = Number(m.is_dead) ? 'Đã gục' : (Number(m.is_ready) ? 'Sẵn sàng' : 'Chưa sẵn sàng');
      return `<div class="amc-member"><span>${esc(m.display_name || uid)} <small>#${esc(uid)}${host ? ' · Chủ phòng' : ''}${element}${power}${hp}</small></span><label><input type="checkbox" data-pin="${esc(uid)}" ${checked} ${host ? 'disabled' : ''}> Ghim</label><em>${state}</em></div>`;
    }).join('') : '<div class="amc-muted">Chưa có dữ liệu thành viên.</div>';
    panel.querySelector('#amc-target').value = cfg.targetMembers;
    panel.querySelector('#amc-route').value = cfg.route;
    panel.querySelector('#amc-normal-target').value = cfg.normalTarget;
    panel.querySelector('#amc-metal').checked = cfg.surrenderMetal;
    panel.querySelector('#amc-autolink').checked = cfg.autoSendLink;
    panel.querySelector('#amc-thread').value = cfg.threadId;
    panel.querySelector('#amc-end-message-enabled').checked = cfg.endMessageEnabled === true;
    panel.querySelector('#amc-leave-message').value = cfg.leaveMessage || '';
    panel.querySelector('#amc-join-message').value = cfg.joinMessage || 'Đang kéo đạo hữu {name}';
    panel.querySelector('#amc-early-kick').checked = cfg.earlyKick !== false;
    panel.querySelector('#amc-early-delay').value = cfg.earlyDelay;
    panel.classList.toggle('is-collapsed', cfg.panelCollapsed === true);
    panel.querySelector('#amc-body').hidden = cfg.panelCollapsed === true;
    panel.querySelector('#amc-toggle-collapse').innerHTML = cfg.panelCollapsed ? `<img src="${AMC_ICON_DATA}" alt="Mê Cung">` : '▴';
    panel.querySelector('#amc-toggle-collapse').title = cfg.panelCollapsed ? 'Mở lại bảng điều khiển Mê Cung' : 'Thu gọn bảng điều khiển Mê Cung';
    panel.querySelector('#amc-normal-count').textContent = `${cfg.normalCount}/${effectiveNormalTarget()}`;
    panel.querySelectorAll('[data-tab]').forEach(b => b.classList.toggle('selected', b.dataset.tab === cfg.activeTab));
    panel.querySelectorAll('[data-page]').forEach(el => el.hidden = el.dataset.page !== cfg.activeTab);
    const logBox = panel.querySelector('#amc-log');
    if (logBox && !logBox.dataset.ready) {
      logBox.innerHTML = logHistory.map(x => `<div class="amc-log-${x.type}">[${esc(x.time)}] ${esc(x.message)}</div>`).join('');
      logBox.dataset.ready = '1';
    }
  }
  function applyPosition(el, pos, fallback) {
    const p = pos || fallback;
    el.style.left = `${Math.max(0, Math.min(window.innerWidth - el.offsetWidth, Number(p.x) || 0))}px`;
    el.style.top = `${Math.max(0, Math.min(window.innerHeight - el.offsetHeight, Number(p.y) || 0))}px`;
    el.style.right = 'auto'; el.style.bottom = 'auto';
  }
  function makeDraggable(el, handle, key) {
    let drag = null;
    handle.addEventListener('pointerdown', e => {
      // Icon nổi cũng là button: vẫn cho phép kéo chính button, nhưng không kéo
      // khi người dùng bấm các nút/ô nhập nằm bên trong phần tiêu đề của panel.
      const control = e.target.closest('input,select,textarea,label');
      if (control) return;
      const r = el.getBoundingClientRect();
      drag = { dx: e.clientX - r.left, dy: e.clientY - r.top, startX: e.clientX, startY: e.clientY, moved: false };
      // Không preventDefault hoặc chiếm pointer của nút: giữ sự kiện click cho icon.
    });
    handle.addEventListener('pointermove', e => {
      if (!drag) return;
      const dx = e.clientX - drag.startX, dy = e.clientY - drag.startY;
      if (Math.abs(dx) + Math.abs(dy) > 5) drag.moved = true;
      if (!drag.moved) return;
      const x = Math.max(0, Math.min(window.innerWidth - el.offsetWidth, e.clientX - drag.dx));
      const y = Math.max(0, Math.min(window.innerHeight - el.offsetHeight, e.clientY - drag.dy));
      el.style.left = `${x}px`; el.style.top = `${y}px`; el.style.right = 'auto'; el.style.bottom = 'auto';
    });
    const stop = () => {
      if (!drag) return;
      const wasMoved = drag.moved;
      drag = null;
      if (!wasMoved) return;
      el.dataset.wasDragged = '1';
      const r = el.getBoundingClientRect();
      cfg[key] = { x: r.left, y: r.top };
      localStorage.setItem(STORE_KEY, JSON.stringify(cfg));
    };
    handle.addEventListener('pointerup', stop);
    handle.addEventListener('pointercancel', stop);
  }
  function buildPanel() {
    if (!document.body || document.querySelector('#amc-panel')) return;
    const panel = document.createElement('section'); panel.id = 'amc-panel';
    panel.innerHTML = `
      <div class="amc-topbar">
        <strong class="amc-brand">Thần Vực Tông</strong>
        <button id="amc-toggle-collapse" type="button" title="Mở bảng điều khiển Mê Cung"><img src="${AMC_ICON_DATA}" alt="Mê Cung"></button>
        <button id="amc-chat-toggle" type="button">CHAT PHÒNG <span id="amc-chat-unread" hidden>0</span></button>
      </div>
      <section id="amc-room-chat" hidden>
        <div class="amc-chat-head"><b>Chat phòng Mê Cung</b><button id="amc-chat-close" type="button">ĐÓNG</button></div>
        <pre id="amc-room-chat-history">Chưa có tin nhắn trong phòng.</pre>
        <div class="amc-chat-compose"><input id="amc-room-chat-input" type="text" maxlength="500" placeholder="Nhập tin nhắn..."><button id="amc-room-chat-send" type="button">GỬI</button></div>
      </section>
      <div id="amc-body">
        <nav class="amc-tabs"><button data-tab="control">Điều khiển</button><button data-tab="members">Thành viên</button><button data-tab="settings">Cài đặt</button><button data-tab="logs">Nhật ký</button></nav>
        <section data-page="control">
          <div class="amc-status" id="amc-status">Chưa đọc trạng thái phòng</div>
          <div class="amc-control-grid">
            <button id="amc-create" type="button">TẠO PHÒNG</button>
            <button id="amc-auto" type="button">BẮT ĐẦU</button>
            <button id="amc-stop" type="button">DỪNG</button>
            <button id="amc-refresh" type="button">LÀM MỚI</button>
            <button id="amc-surrender" type="button">ĐẦU HÀNG</button>
            <button id="amc-disband" type="button">GIẢI TÁN</button>
            <button id="amc-copy" type="button">SAO CHÉP LINK</button>
            <button id="amc-send" type="button">GỬI LINK TÔNG MÔN</button>
            <button id="amc-lock-room" type="button">MỞ PHÒNG</button>
          </div>
          <div class="amc-section"><b>Tiến trình ải Thường</b><span id="amc-normal-count">0/1</span></div>
        </section>
        <section data-page="members" hidden><div class="amc-section"><b>Thành viên · ghim để giữ lại</b><div id="amc-members"></div></div></section>
        <section data-page="settings" hidden><div class="amc-grid">
          <label>Tổng thành viên (kể cả chủ phòng)<input id="amc-target" type="number" min="1" max="5"></label>
          <label>Lộ trình<select id="amc-route"><option value="nightmare-hard-normal">Ác Mộng → Khó → Thường</option><option value="hard-normal">Khó → Thường</option><option value="normal-only">Chỉ Thường</option></select></label>
          <label>Số trận Thường bạn đặt (chưa cộng lộ trình)<input id="amc-normal-target" type="number" min="1" max="99"></label>
          <label class="amc-check"><input id="amc-metal" type="checkbox"> Đầu hàng boss hệ Kim ở Ác Mộng</label>
          <label class="amc-check"><input id="amc-autolink" type="checkbox"> Tự gửi link đến Tông Môn</label>
          <label>ID chat Tông Môn<input id="amc-thread" type="text" placeholder="22239"></label>
          <label class="amc-check"><input id="amc-end-message-enabled" type="checkbox"> Bật gửi tin nhắn</label>
          <label>Tin nhắn khi thành viên rời phòng<textarea id="amc-leave-message" rows="2" maxlength="2000" placeholder="Nhập nội dung tin nhắn..."></textarea></label>
          <label>Tin nhắn khi có thành viên mới vào<textarea id="amc-join-message" rows="2" maxlength="2000" placeholder="Ví dụ: Đang kéo đạo hữu {name}"></textarea></label>
          <label class="amc-check"><input id="amc-early-kick" type="checkbox"> Trục xuất sớm thành viên chưa sẵn sàng sau kết quả ải</label>
          <label>Thời gian chờ trục xuất (giây)<input id="amc-early-delay" type="number" min="1" max="120"></label>
        </div></section>
        <section data-page="logs" hidden><div id="amc-log"></div></section>
      </div>`;
    document.body.appendChild(panel);
    const chatToggle = panel.querySelector('#amc-chat-toggle');
    panel.querySelectorAll('[data-tab]').forEach(b => b.onclick = () => { cfg.activeTab = b.dataset.tab; saveConfig(); });
    panel.querySelector('#amc-toggle-collapse').onclick = e => { if (panel.dataset.wasDragged === '1') { panel.dataset.wasDragged = '0'; e.preventDefault(); return; } cfg.panelCollapsed = !cfg.panelCollapsed; const x = cfg.panelCollapsed ? window.innerWidth - 60 : window.innerWidth - 360; panel.style.left = `${Math.max(8, Math.min(window.innerWidth - (cfg.panelCollapsed ? 52 : 340), x))}px`; panel.style.right = 'auto'; cfg.panelPosition = { x: parseFloat(panel.style.left) || 8, y: parseFloat(panel.style.top) || 84 }; saveConfig(); };
    panel.querySelector('#amc-chat-toggle').onclick = () => toggleRoomChat();
    panel.querySelector('#amc-chat-close').onclick = () => toggleRoomChat(false);
    panel.querySelector('#amc-room-chat-send').onclick = sendRoomChat;
    panel.querySelector('#amc-room-chat-input').addEventListener('keydown', e => { if (e.key === 'Enter') sendRoomChat(); });
    panel.querySelector('#amc-create').onclick = createRoom;
    panel.querySelector('#amc-auto').onclick = () => {
      if (cfg.enabled) return;
      cfg.enabled = true; stopped = false; saveConfig(); log('Đã bắt đầu tự động Mê Cung.'); tick();
    };
    panel.querySelector('#amc-stop').onclick = () => {
      cfg.enabled = false; stopped = true;
      if (timer) clearTimeout(timer); timer = null;
      saveConfig(); log('Đã dừng tự động Mê Cung.'); render();
    };
    panel.querySelector('#amc-refresh').onclick = refreshStatus;
    panel.querySelector('#amc-surrender').onclick = manualSurrender;
    panel.querySelector('#amc-disband').onclick = disbandRoom;
    panel.querySelector('#amc-copy').onclick = copyLink;
    panel.querySelector('#amc-send').onclick = sendLink;
    panel.querySelector('#amc-lock-room').onclick = toggleRoomLock;
    panel.querySelector('#amc-target').onchange = e => { cfg.targetMembers = clamp(e.target.value, 1, 5); saveConfig(); };
    panel.querySelector('#amc-route').onchange = e => { cfg.route = e.target.value; cfg.routeIndex = 0; saveConfig(); render(); };
    panel.querySelector('#amc-normal-target').onchange = e => { cfg.normalTarget = clamp(e.target.value, 1, 99); saveConfig(); render(); };
    panel.querySelector('#amc-metal').onchange = e => { cfg.surrenderMetal = e.target.checked; saveConfig(); };
    panel.querySelector('#amc-autolink').onchange = e => { cfg.autoSendLink = e.target.checked; saveConfig(); };
    panel.querySelector('#amc-thread').onchange = e => { cfg.threadId = e.target.value.trim(); saveConfig(); };
    panel.querySelector('#amc-end-message-enabled').onchange = e => { cfg.endMessageEnabled = e.target.checked; saveConfig(); };
    // Lưu ngay từng lần gõ, không đợi onchange/blur, để nội dung không mất khi tải lại trang.
    panel.querySelector('#amc-leave-message').addEventListener('input', e => {
      cfg.leaveMessage = e.target.value;
      localStorage.setItem(STORE_KEY, JSON.stringify(cfg));
    });
    panel.querySelector('#amc-join-message').addEventListener('input', e => {
      cfg.joinMessage = e.target.value;
      localStorage.setItem(STORE_KEY, JSON.stringify(cfg));
    });
    panel.querySelector('#amc-early-kick').onchange = e => {
      cfg.earlyKick = e.target.checked;
      if (!cfg.earlyKick) { for (const id of earlyKickTimers.values()) clearTimeout(id); earlyKickTimers.clear(); }
      saveConfig();
    };
    panel.querySelector('#amc-early-delay').onchange = e => { cfg.earlyDelay = clamp(e.target.value, 1, 120); saveConfig(); };
    panel.querySelector('#amc-members').onchange = e => { const input=e.target.closest('[data-pin]'); if(!input)return; const uid=String(input.dataset.pin); cfg.pinned=input.checked?[...new Set([...cfg.pinned.map(String),uid])]:cfg.pinned.filter(x=>String(x)!==uid); saveConfig(); };
    render();
  }
  function clamp(v, min, max) {
    const n = Math.floor(Number(v));
    return Number.isFinite(n) ? Math.max(min, Math.min(max, n)) : min;
  }
  async function refreshStatus() {
    try {
      const raw = await api('user-status');
      const s = normalizeStatus(raw);
      if (s?.room && typeof s.room === 'object') s.members = membersOf(s);
      lastStatus = s;
      lastRoomId = s.room_id || null;
      lastInviteToken = s.invite_token || null;
      render();
      return s;
    } catch (e) { log(e.message, 'error'); throw e; }
  }
  async function beginManualAction() {
    manualActionBusy = true;
    if (timer) clearTimeout(timer);
    timer = null;
    render();
    // Nếu một request đánh/khởi tạo đang chạy, đợi nó kết thúc rồi mới gửi lệnh thủ công.
    const deadline = Date.now() + 15000;
    while (busy && Date.now() < deadline) {
      await new Promise(resolve => setTimeout(resolve, 100));
    }
    if (busy) {
      manualActionBusy = false;
      render();
      throw new Error('Thao tác tự động hiện tại chưa kết thúc. Bạn thử bấm lại sau ít giây nhé.');
    }
    if (timer) clearTimeout(timer);
    timer = null;
  }
  function resumeAfterManualAction() {
    manualActionBusy = false;
    render();
    if (cfg.enabled) scheduleNext(1200);
  }
  async function manualSurrender() {
    if (manualActionBusy) return;
    if (!confirm('Bạn chắc chắn muốn ĐẦU HÀNG trận hiện tại? Tự động sẽ tiếp tục sau khi thao tác hoàn tất nếu đang được bật.')) return;
    try {
      await beginManualAction();
      const s = await api('user-status');
      lastStatus = s;
      if (!s?.in_room || String(s.status).toLowerCase() !== 'battle') {
        throw new Error('Tài khoản hiện không ở trong trận nên không thể đầu hàng.');
      }
      await api('surrender', 'POST', { room_code: s.room_code });
      log('Đã gửi lệnh đầu hàng. Đang chờ phòng trở về phòng chờ...');
      lastStatus = await api('user-status');
      render();
    } catch (e) {
      log(`Đầu hàng thất bại: ${e.message}`, 'error');
    } finally {
      resumeAfterManualAction();
    }
  }
  async function disbandRoom() {
    if (manualActionBusy) return;
    if (!confirm('GIẢI TÁN PHÒNG hiện tại? Thao tác này sẽ đóng phòng cho tất cả thành viên.')) return;
    try {
      await beginManualAction();
      const s = normalizeStatus(await api('user-status'));
      lastStatus = s;
      if (!s?.in_room || !s?.room_code) throw new Error('Tài khoản hiện không ở trong phòng nào.');

      const roomCode = String(s.room_code);
      const result = await api('disband', 'POST', { room_code: roomCode });
      // Một số endpoint trả kết quả trong data; cũng xác nhận bằng trạng thái
      // phòng thực tế để không báo lỗi giả khi server đã giải tán nhưng response thiếu success.
      let confirmed = result?.success === true || result?.data?.success === true;
      let fresh = null;
      for (let i = 0; i < 6 && !confirmed; i++) {
        await new Promise(resolve => setTimeout(resolve, 500));
        fresh = normalizeStatus(await api('user-status'));
        if (!fresh?.in_room || String(fresh.room_code || '') !== roomCode) confirmed = true;
      }
      if (!confirmed) {
        const detail = result?.message || result?.data?.message || 'Máy chủ chưa xác nhận phòng đã đóng.';
        throw new Error(`${detail} (phòng ${roomCode} vẫn còn trong user-status).`);
      }

      log(`Đã giải tán phòng ${roomCode}.`);
      cfg.pendingChestClaim = null;
      cfg.pendingFloorMode = '';
      cfg.pendingCleanup = false;
      cfg.awaitingChestSignal = false;
      cfg.awaitingLobbySince = 0;
      cfg.nextStartAt = 0;
      cfg.nativeBattleStartedAt = 0;
      cfg.activeTeamSignature = '';
      cfg.resetRouteAfterBattle = false;
      cfg.nativeBattleMode = '';
      cfg.nativeBattleRoomCode = '';
      cfg.nativeBattleStage = 0;
      cfg.waitingForNewCarry = false;
      cfg.normalCount = 0;
      cfg.routeIndex = 0;
      cfg.autoLinkRoomCode = ''; cfg.autoLinkCreatedAt = 0; cfg.autoLinkLastToken = ''; cfg.autoLinkRetryAt = 0;
      saveConfig();
      lastStatus = fresh && fresh.in_room ? fresh : { in_room: false, status: 'waiting' };
      lastMembers = [];
      lastRoomId = null;
      lastInviteToken = null;
      roomCreatedByTool = false;
      cfg.roomLocked = null;
      render();
    } catch (e) {
      log(`Giải tán phòng thất bại: ${e.message}`, 'error');
    } finally {
      resumeAfterManualAction();
    }
  }

  async function createRoom() {
    if (busy) return;
    busy = true;
    let reloadAfterCreate = false;
    try {
      const mode = routeModes()[0];
      const result = await api('create-room', 'POST', { is_locked: 1, difficulty_mode: mode });
      if (!result?.success) throw new Error('Tạo phòng không thành công.');
      roomCreatedByTool = true;
      reloadAfterCreate = true;
      cfg.roomLocked = true;
      // Phòng mới là một lượt hoàn toàn mới: xóa mọi khóa/cờ còn sót từ phòng cũ.
      cfg.routeIndex = 0;
      cfg.normalCount = 0;
      cfg.waitingForNewCarry = false;
      cfg.pendingChestClaim = null;
      cfg.pendingFloorMode = '';
      cfg.pendingCleanup = false;
      cfg.awaitingChestSignal = false;
      cfg.awaitingLobbySince = 0;
      cfg.nativeBattleMode = '';
      cfg.nativeBattleRoomCode = '';
      cfg.nativeBattleStage = 0;
      lastNativeClaimKey = '';
      lastBossSignature = '';
      lastFloorHandled = '';
      lastMembers = [];
      // Bộ đếm luôn bắt đầu tại thời điểm nhấn TẠO PHÒNG, không phụ thuộc checkbox gửi link.
      cfg.autoLinkRoomCode = String(result.room_code || '');
      cfg.autoLinkCreatedAt = Date.now();
      cfg.autoLinkLastToken = cfg.autoSendLink ? '' : String(result.invite_token || '');
      cfg.autoLinkRetryAt = 0;
      saveConfig();
      log(`Đã tạo phòng ${result.room_code || ''} · ${modeLabel(result.difficulty_mode || mode)}.`);
      const s = await refreshStatus();
      if (!cfg.autoLinkRoomCode) cfg.autoLinkRoomCode = String(s.room_code || '');
      if (!cfg.autoLinkLastToken && !cfg.autoSendLink) cfg.autoLinkLastToken = String(s.invite_token || '');
      saveConfig();
      if (cfg.autoSendLink) {
        const token = String(result.invite_token || s.invite_token || '');
        if (!cfg.autoLinkRoomCode) throw new Error('Không xác định được mã phòng để theo dõi link tự động.');
        await sendAutoRoomLink(s, token);
        log('Đã gửi link khi tạo phòng. Link có hiệu lực 1 giờ; chỉ làm mới khi có người xin link sau khi hết hạn.');
      } else {
        log('Đã ghi nhận thời điểm tạo phòng. Không tự làm mới link khi hết hạn nếu chưa có người xin link.');
      }
    } catch (e) { log(e.message, 'error'); }
    finally {
      busy = false;
      render();
      if (reloadAfterCreate) {
        log('Phòng đã được tạo. Tự tải lại trang để hiển thị phòng mới...');
        setTimeout(() => location.reload(), 900);
      }
    }
  }
  async function copyLink() {
    try {
      const s = await refreshStatus();
      const link = getRoomLink(s);
      await navigator.clipboard.writeText(link);
      log('Đã sao chép link phòng.');
    } catch (e) { log(e.message, 'error'); }
  }
  async function sendLink() {
    try {
      const s = await refreshStatus();
      const link = getRoomLink(s);
      await chatSend(`Cùng nhau vượt ải Mê Cung các đạo hữu ơi:<br/>Phòng ${s.room_code}<br/>${link}`);
      log('Đã gửi link phòng vào Tông Môn.');
    } catch (e) { log(e.message, 'error'); }
  }
  async function kickMember(s, member, reason) {
    const targetUid = uidKey(member?.user_id);
    const hostUid = uidKey(s?.host_uid);
    const selfUid = uidKey(currentAccountUid(s));

    // Không gửi request kick nếu không xác định được chủ phòng hoặc UID mục tiêu.
    if (!targetUid) throw new Error('Thiếu UID thành viên; đã hủy lệnh trục xuất để bảo vệ chủ phòng.');
    if (!hostUid) throw new Error('API không trả host_uid; đã hủy trục xuất để tránh kick nhầm chủ phòng.');
    if (targetUid === hostUid || (selfUid && targetUid === selfUid) || isHost(member, s) || isPinned(targetUid)) return false;

    // Đọc lại trạng thái ngay trước request để không dùng danh sách thành viên cũ.
    const latest = await api('user-status');
    if (!latest?.in_room || String(latest.room_code) !== String(s.room_code)) {
      throw new Error('Phòng đã thay đổi hoặc tài khoản không còn trong phòng; hủy trục xuất.');
    }
    const latestHostUid = uidKey(latest.host_uid);
    const latestSelfUid = uidKey(currentAccountUid(latest));
    if (!latestHostUid) throw new Error('Không xác minh được host_uid mới nhất; hủy trục xuất.');
    if (latestSelfUid && latestSelfUid === targetUid) {
      throw new Error('UID mục tiêu là tài khoản đang chạy tool; đã chặn lệnh kick.');
    }
    if (targetUid === latestHostUid) {
      throw new Error('UID mục tiêu là chủ phòng; đã chặn lệnh kick.');
    }
    const freshMember = membersOf(latest).find(m => uidKey(m.user_id) === targetUid);
    if (!freshMember || isHost(freshMember, latest) || isPinned(targetUid)) return false;

    await api('kick', 'POST', { room_code: latest.room_code, user_id: Number(targetUid) });
    log(`Đã gửi lệnh trục xuất ${freshMember.display_name || targetUid}${reason ? ` (${reason})` : ''}.`);
    return true;
  }
  async function expelAllUnpinned(s) {
    if (!isWaiting(s)) throw new Error('Chỉ trục xuất sau khi phòng đã trở về sảnh.');
    const initialHostUid = uidKey(s?.host_uid);
    const initialSelfUid = uidKey(currentAccountUid(s));
    if (!initialHostUid) throw new Error('Không xác định được UID chủ phòng; đã dừng dọn thành viên để bảo vệ acc chủ.');
    if (initialSelfUid && initialSelfUid !== initialHostUid) {
      throw new Error('UID tài khoản hiện tại không trùng host_uid; đã dừng trục xuất để tránh làm chủ phòng rời phòng.');
    }

    // Mỗi lần chỉ kick một người sau khi đọc lại user-status; không dùng snapshot cũ.
    while (cfg.enabled) {
      const latest = await api('user-status');
      if (!latest?.in_room || String(latest.room_code) !== String(s.room_code)) {
        throw new Error('Tài khoản chủ phòng không còn ở đúng phòng; đã dừng quá trình trục xuất.');
      }
      if (!isWaiting(latest)) throw new Error('Phòng rời sảnh trong lúc trục xuất; sẽ kiểm tra lại ở lượt sau.');
      const hostUid = uidKey(latest.host_uid);
      const selfUid = uidKey(currentAccountUid(latest));
      if (!hostUid || hostUid !== initialHostUid || (selfUid && selfUid !== hostUid)) {
        throw new Error('Thông tin chủ phòng thay đổi hoặc không khớp; đã dừng trục xuất để bảo vệ acc chủ.');
      }

      const next = unpinnedMembers(latest)[0];
      if (!next) break;
      try {
        await kickMember(latest, next, 'đủ lượt Thường');
      } catch (e) {
        log(`Không trục xuất được ${next.display_name || next.user_id}: ${e.message}`, 'error');
        throw e;
      }

      // Xác nhận chủ phòng vẫn ở trong phòng sau từng lệnh kick.
      const afterKick = await api('user-status');
      if (!afterKick?.in_room || String(afterKick.room_code) !== String(s.room_code)) {
        throw new Error('Sau lệnh trục xuất, API báo tài khoản đã rời phòng. Đã dừng các lệnh tiếp theo.');
      }
      if (uidKey(afterKick.host_uid) !== initialHostUid) {
        throw new Error('host_uid thay đổi sau lệnh trục xuất; đã dừng để tránh tác động nhầm.');
      }
      s = afterKick;
    }

    const verify = await api('user-status');
    if (!verify?.in_room || String(verify.room_code) !== String(s.room_code) ||
        uidKey(verify.host_uid) !== initialHostUid) {
      throw new Error('Không xác nhận được acc chủ vẫn ở trong phòng; chưa đánh dấu dọn phòng hoàn tất.');
    }
    const remain = unpinnedMembers(verify);
    if (remain.length) throw new Error(`Còn ${remain.length} thành viên chưa ghim; chưa hoàn tất dọn phòng.`);
    lastStatus = verify; render();
    return true;
  }
  function scheduleEarlyKicks(s) {
    if (!cfg.earlyKick || !cfg.earlyKickEligible || !isWaiting(s)) return;
    const unready = unpinnedMembers(s).filter(m => !Number(m.is_ready));
    const current = new Set(unready.map(m => String(m.user_id)));
    for (const [uid, timerId] of earlyKickTimers) {
      if (!current.has(uid)) { clearTimeout(timerId); earlyKickTimers.delete(uid); }
    }
    for (const m of unready) {
      const uid = String(m.user_id);
      if (earlyKickTimers.has(uid)) continue;
      const timerId = setTimeout(async () => {
        earlyKickTimers.delete(uid);
        if (!cfg.enabled) return;
        try {
          const latest = await api('user-status');
          const still = membersOf(latest).find(x => String(x.user_id) === uid);
          if (isWaiting(latest) && still && !Number(still.is_ready) && !isPinned(uid) && !isHost(still, latest)) {
            await kickMember(latest, still, 'chưa sẵn sàng');
            lastStatus = await api('user-status');
            render();
          }
        } catch (e) { log(`Lỗi trục xuất sớm: ${e.message}`, 'error'); }
      }, Math.max(1, Number(cfg.earlyDelay) || 5) * 1000);
      earlyKickTimers.set(uid, timerId);
    }
  }
  function allReady(s) {
    const ms = membersOf(s);
    return ms.length >= Number(cfg.targetMembers) && ms.every(m => Number(m.is_ready) === 1);
  }
  async function setModeAndStart(s, mode) {
    // Không bắt đầu trận mới khi game chưa xác nhận nhận rương của lượt trước.
    if (!cfg.enabled || manualActionBusy || cfg.pendingChestClaim || cfg.pendingFloorMode || !isWaiting(s) || !allReady(s)) return false;
    if (s.difficulty_mode !== mode) {
      const changed = await api('set-room-mode', 'POST', { room_code: s.room_code, difficulty_mode: mode });
      if (Array.isArray(changed?.members) && changed.members.length) {
        lastStatus = { ...s, ...changed, members: changed.members };
        render();
      }
      if (changed?.difficulty_mode && changed.difficulty_mode !== mode) {
        throw new Error(`Request đổi độ khó trả về ${modeLabel(changed.difficulty_mode)}, chưa đúng ${modeLabel(mode)}.`);
      }
      log(`Request đổi độ khó ${modeLabel(mode)} thành công. Đang xác nhận lại phòng...`);
      s = normalizeStatus(await api('user-status'));
      lastStatus = s;
      render();
      if (s.difficulty_mode !== mode) {
        log(`user-status chưa xác nhận độ khó ${modeLabel(mode)}; tạm hoãn bắt đầu để tránh vào sai chế độ.`, 'error');
        return false;
      }
      log(`Đã xác nhận độ khó: ${modeLabel(mode)}. Chờ 5 giây để game cập nhật sảnh trước khi bắt đầu.`);
      cfg.nextStartAt = Date.now() + 5000;
      saveConfig();
      return false;
    }
    await api('start', 'POST', { room_code: s.room_code });
    log(`Bắt đầu Mê Cung ${modeLabel(mode)}.`);
    return true;
  }
  async function finishFloor(s, mode) {
    if (cfg.pendingFloorMode) return;
    cfg.pendingFloorMode = mode;
    if (mode === 'normal') {
      cfg.normalCount += 1;
      if (cfg.normalCount >= effectiveNormalTarget()) cfg.pendingCleanup = true;
      log(`Hoàn thành Mê Cung Thường ${cfg.normalCount}/${effectiveNormalTarget()}.`);
    }
    saveConfig();
    log('Đã xác nhận nhận rương. Chờ xác nhận trạng thái sảnh trước khi đổi độ khó.');
  }
  async function processLobbyCompletion(s) {
    // Hàm này chỉ được gọi từ nhánh tick đã xác nhận isWaiting(s).
    // API đôi khi vẫn giữ current_stage = 5 sau khi đã về sảnh;
    // không dùng current_stage để chặn xử lý hoàn thành, nếu không tool sẽ kẹt mãi.
    if (!isWaiting(s) || !cfg.pendingFloorMode) return false;
    if (cfg.resetRouteAfterBattle) {
      cfg.normalCount = 0;
      cfg.routeIndex = 0;
      cfg.pendingFloorMode = '';
      cfg.pendingCleanup = false;
      cfg.resetRouteAfterBattle = false;
      cfg.waitingForNewCarry = false;
      cfg.awaitingChestSignal = false;
      cfg.awaitingLobbySince = 0;
      cfg.nextStartAt = Date.now() + 6000;
      cfg.nativeBattleMode = '';
      cfg.nativeBattleRoomCode = '';
      cfg.nativeBattleStage = 0;
      cfg.nativeBattleStartedAt = 0;
      lastNativeClaimKey = '';
      saveConfig();
      log('Đội hình đã thay đổi trong trận. Đã hủy tiến trình của nhóm cũ; nhóm mới sẽ bắt đầu lại từ Ác Mộng sau khi sảnh ổn định.');
      return true;
    }
    if (cfg.pendingCleanup) {
      await expelAllUnpinned(s);
      cfg.normalCount = 0; cfg.routeIndex = 0; cfg.pendingFloorMode = ''; cfg.pendingCleanup = false;
      cfg.waitingForNewCarry = true;
      cfg.awaitingChestSignal = false; cfg.awaitingLobbySince = 0; cfg.nextStartAt = Date.now() + 6000; cfg.nativeBattleStartedAt = 0; cfg.nativeBattleMode = ''; cfg.nativeBattleRoomCode = ''; cfg.nativeBattleStage = 0;
      lastNativeClaimKey = '';
      saveConfig();
      log('Đã trục xuất toàn bộ thành viên không ghim. Giữ chủ phòng và thành viên ghim; chờ người mới.');
      return true;
    }
    const completedMode = cfg.pendingFloorMode;
    const modes = routeModes();
    let idx = modes.indexOf(completedMode); if (idx < 0) idx = 0;
    cfg.routeIndex = Math.min(idx + 1, modes.length - 1);
    cfg.pendingFloorMode = ''; cfg.awaitingChestSignal = false; cfg.awaitingLobbySince = 0;
    cfg.nextStartAt = Date.now() + 6000; cfg.nativeBattleStartedAt = 0;
    cfg.nativeBattleMode = ''; cfg.nativeBattleRoomCode = ''; cfg.nativeBattleStage = 0;
    // Cùng một phòng có thể đánh nhiều lượt Thường; mở khóa claimKey cũ
    // sau khi lượt trước đã được xử lý xong ở sảnh.
    lastNativeClaimKey = '';
    saveConfig();
    log(`Phòng đã về sảnh. Lượt tiếp theo: ${modeLabel(modes[cfg.routeIndex])}.`);
    return true;
  }

  function currentTeamSignature(s) {
    return membersOf(s)
      .filter(m => !isHost(m, s))
      .map(m => uidKey(m.user_id))
      .filter(Boolean)
      .sort()
      .join(',');
  }
  function detectTeamChangeDuringBattle(s) {
    const signature = currentTeamSignature(s);
    if (!signature) return;
    if (!cfg.activeTeamSignature) {
      cfg.activeTeamSignature = signature;
      saveConfig();
      return;
    }
    if (signature === cfg.activeTeamSignature) return;
    const previous = cfg.activeTeamSignature;
    cfg.activeTeamSignature = signature;
    cfg.resetRouteAfterBattle = true;
    // Không xóa tín hiệu claim đang xử lý: nếu trận hiện tại thật sự nhận rương,
    // sẽ chờ về sảnh rồi reset thay vì tiến tiếp lộ trình cũ.
    cfg.pendingCleanup = false;
    saveConfig();
    log(`Đội hình thay đổi giữa trận (${previous || 'trống'} → ${signature}). Sẽ đặt lại lộ trình từ Ác Mộng cho nhóm mới khi về sảnh.`, 'error');
  }

  async function monitorBattle(s) {
    if (manualActionBusy || !cfg.enabled) return;
    const mode = s.difficulty_mode || cfg.nativeBattleMode || 'normal';
    const roomCode = String(s.room_code || '');
    if (!cfg.nativeBattleStartedAt || mode !== cfg.nativeBattleMode || (roomCode && roomCode !== cfg.nativeBattleRoomCode)) {
      cfg.nativeBattleStartedAt = Date.now();
    }
    detectTeamChangeDuringBattle(s);
    const boss = s.boss || {};
    const element = String(boss.element || boss.ngu_hanh || boss.element_type || '').toLowerCase();
    const stage = Number([s.current_stage, s.stage, boss.stage].find(v => Number(v) > 0) || 0);
    cfg.nativeBattleMode = mode;
    cfg.nativeBattleRoomCode = s.room_code || cfg.nativeBattleRoomCode;
    if (Number.isFinite(stage) && stage > 0) cfg.nativeBattleStage = stage;
    if (cfg.nativeBattleStage >= 5) cfg.awaitingChestSignal = true;
    saveConfig();

    const sig = `${s.room_id || s.room_code}:${mode}:${stage || ''}:${element}`;
    if (cfg.surrenderMetal && mode === 'nightmare' && element.includes('kim')) {
      if (lastBossSignature !== sig) {
        await api('surrender', 'POST', { room_code: s.room_code });
        lastBossSignature = sig;
        log('Gặp boss hệ Kim ở Ác Mộng: đã gửi lệnh đầu hàng. Chờ game đưa phòng về sảnh.');
      }
      scheduleNext(2500);
      return;
    }
    lastBossSignature = '';
    // Trang game tự đánh toàn bộ các lượt boss và tự nhận rương.
    // Nếu đã tới ải 5 mà chưa bắt được response nhận rương, tuyệt đối không tự start vòng mới.
    if (cfg.awaitingChestSignal) {
      scheduleNext(1800);
      return;
    }
    scheduleNext(2200);
  }
  function scheduleNext(ms = 1800) {
    if (timer) clearTimeout(timer);
    timer = setTimeout(tick, ms);
  }
  async function tick() {
    if (!cfg.enabled || stopped || busy || manualActionBusy) return;
    try {
      let s = normalizeStatus(await api('user-status'));
      const observedState = String(s?.status || '').toLowerCase();
      if (lastObservedMazeStatus === 'battle' && isWaiting(s)) {
        cfg.earlyKickEligible = true;
        saveConfig();
        log('Trận vừa kết thúc và phòng đã về sảnh; bắt đầu tính thời gian chờ trục xuất sớm nếu có người chưa sẵn sàng.');
      } else if (observedState === 'battle') {
        cfg.earlyKickEligible = false;
        for (const id of earlyKickTimers.values()) clearTimeout(id);
        earlyKickTimers.clear();
      }
      lastObservedMazeStatus = observedState;
      lastStatus = s;
      lastRoomId = s.room_id || null;
      lastInviteToken = s.invite_token || null;
      render();
      await observeMemberChanges(s);
      if (!s.in_room) {
        scheduleNext(3000);
        return;
      }
      if (s.status === 'battle') {
        if (cfg.pendingFloorMode) { scheduleNext(1800); return; }
        await monitorBattle(s);
        return;
      }
      if (isWaiting(s)) {
        lastBossSignature = '';
        if (cfg.awaitingChestSignal && !cfg.pendingFloorMode) {
          recoverNativeChestClaimFromPerformance(s);
        }
        if (cfg.awaitingChestSignal && !cfg.pendingFloorMode) {
          // Khi boss ải 5 bị đầu hàng/đánh bại, game vẫn đưa phòng về sảnh
          // nhưng không phát sinh claim-boss5-chest. Chờ một khoảng ngắn để
          // observer/Performance API bắt response nhận rương trước khi coi là lượt lỗi.
          if (!Number(cfg.awaitingLobbySince)) {
            cfg.awaitingLobbySince = Date.now();
            saveConfig();
            log('Đã về sảnh sau ải 5. Đang chờ xác nhận nhận rương từ game...');
            scheduleNext(2500);
            return;
          }
          const lobbyWait = Date.now() - Number(cfg.awaitingLobbySince);
          if (lobbyWait < 10000) {
            scheduleNext(2500);
            return;
          }
          const failedMode = cfg.nativeBattleMode || s.difficulty_mode || 'nightmare';
          cfg.awaitingChestSignal = false;
          cfg.awaitingLobbySince = 0;
          cfg.nextStartAt = Date.now() + 6000;
          cfg.nativeBattleStartedAt = 0;
          cfg.nativeBattleStage = 0;
          if (cfg.resetRouteAfterBattle) {
            cfg.routeIndex = 0;
            cfg.normalCount = 0;
            cfg.resetRouteAfterBattle = false;
            cfg.activeTeamSignature = currentTeamSignature(s);
          }
          cfg.nativeBattleMode = failedMode;
          cfg.nativeBattleRoomCode = s.room_code || cfg.nativeBattleRoomCode;
          lastNativeClaimKey = '';
          saveConfig();
          log(`Không có xác nhận nhận rương sau khi về sảnh. Xem lượt ${modeLabel(failedMode)} là chưa hoàn thành (đầu hàng/thất bại), giữ nguyên độ khó và tiếp tục lượt mới.`, 'error');
        }
        if (cfg.pendingFloorMode) {
          const processed = await processLobbyCompletion(s);
          if (!processed) { scheduleNext(1800); return; }
          s = normalizeStatus(await api('user-status')); lastStatus = s; render();
        }
        scheduleEarlyKicks(s);
        if (Number(cfg.nextStartAt) > Date.now()) {
          scheduleNext(Math.min(2500, Math.max(500, Number(cfg.nextStartAt) - Date.now())));
          return;
        }
        if (cfg.waitingForNewCarry) {
          const newCarryPresent = unpinnedMembers(s).length > 0;
          if (!newCarryPresent) { scheduleNext(2500); return; }
          cfg.waitingForNewCarry = false;
          cfg.routeIndex = 0;
          cfg.normalCount = 0;
          cfg.activeTeamSignature = currentTeamSignature(s);
          cfg.resetRouteAfterBattle = false;
          saveConfig();
          log('Đã có thành viên được kéo mới. Đặt lại lộ trình từ Ác Mộng.');
        }
        const lobbyTeamSignature = currentTeamSignature(s);
        if (lobbyTeamSignature) {
          if (!cfg.activeTeamSignature) {
            cfg.activeTeamSignature = lobbyTeamSignature;
            saveConfig();
          } else if (lobbyTeamSignature !== cfg.activeTeamSignature) {
            cfg.activeTeamSignature = lobbyTeamSignature;
            cfg.routeIndex = 0;
            cfg.normalCount = 0;
            cfg.pendingFloorMode = '';
            cfg.pendingCleanup = false;
            cfg.awaitingChestSignal = false;
            cfg.awaitingLobbySince = 0;
            cfg.resetRouteAfterBattle = false;
            cfg.nextStartAt = Date.now() + 6000;
            saveConfig();
            log('Đội hình trong sảnh đã thay đổi. Đặt lại lộ trình từ Ác Mộng và chờ sảnh ổn định.', 'error');
            scheduleNext(2500);
            return;
          }
        }
        if (allReady(s)) {
          // Tool chỉ chạy trên /me-cung nên có thể khởi động trận trực tiếp tại đây.
          const modes = routeModes();
          const mode = modes[currentModeIndex()];
          await setModeAndStart(s, mode);
          scheduleNext(1800);
          return;
        }
      }
      scheduleNext(2500);
    } catch (e) {
      log(`Không đọc được trạng thái: ${e.message}`, 'error');
      scheduleNext(5000);
    }
  }

  const mazeStyle = document.createElement('style');
  mazeStyle.textContent = `
    /* Bảng điều khiển nổi; trang Mê Cung được nhúng bên dưới ở trang chủ */
    #amc-panel{position:fixed!important;z-index:2147483647!important;left:auto;right:14px;top:84px;width:min(340px,calc(100vw - 20px));max-height:calc(100vh - 100px);overflow:auto;background:#111827;color:#f3f4f6;border:1px solid #4b5563;border-radius:12px;box-shadow:0 12px 38px #0009;padding:8px;font:12px/1.4 Arial,sans-serif;pointer-events:auto!important}
    #hh3d-am-maze-frame{display:none!important}
    #amc-panel.is-collapsed{width:44px!important;height:44px!important;min-width:44px!important;min-height:44px!important;max-width:44px!important;max-height:44px!important;overflow:hidden!important;padding:0!important;border-radius:50%!important;background:#090b12!important;border:1px solid #ec4899!important;box-shadow:0 3px 12px #0009!important;pointer-events:auto!important}
    #amc-panel.is-collapsed .amc-topbar{margin:0;width:100%;height:100%;display:block}#amc-panel.is-collapsed .amc-brand{display:none!important}
    #amc-panel.is-collapsed #amc-toggle-collapse{display:block;width:100%;height:100%;padding:0;border:0;border-radius:50%;background:transparent}
    #amc-toggle-collapse img{display:block;width:100%;height:100%;object-fit:cover;border-radius:50%}
    #amc-panel.is-collapsed #amc-chat-toggle,#amc-panel.is-collapsed #amc-body,#amc-panel.is-collapsed #amc-room-chat{display:none!important}
    #amc-panel:not(.is-collapsed) #amc-toggle-collapse img{display:none}
    #amc-panel *{box-sizing:border-box}#amc-body{padding:0;max-height:none;overflow:visible}.amc-topbar{display:flex;gap:6px;align-items:center;margin:0 0 7px}.amc-brand{flex:1;align-self:center;color:#f9a8d4;font-size:14px;white-space:nowrap}.amc-topbar button{flex:1}.amc-topbar #amc-toggle-collapse{flex:0 0 34px;padding:5px;font-size:16px}.amc-topbar #amc-chat-toggle{background:#1e40af}.amc-topbar #amc-chat-unread{display:inline-block;background:#b91c1c;color:#fff;border-radius:10px;padding:1px 5px;margin-left:4px;font-size:10px}.amc-chat-head{display:flex;justify-content:space-between;align-items:center;margin-bottom:6px}.amc-chat-head button{padding:4px 8px!important}.amc-chat-compose{display:flex;gap:5px;margin-top:6px}.amc-chat-compose input{flex:1;min-width:0;background:#0b1220;border:1px solid #4b5563;border-radius:5px;color:#fff;padding:7px}#amc-room-chat{background:#0b1220;border:1px solid #374151;border-radius:7px;padding:8px;margin-bottom:8px;color:#e5e7eb}#amc-room-chat-history{white-space:pre-wrap;overflow-wrap:anywhere;max-height:210px;overflow:auto;margin:0;background:#111827;border-radius:5px;padding:7px;font:11px/1.45 Arial,sans-serif}#amc-panel [hidden]{display:none!important}.amc-tabs{display:grid;grid-template-columns:repeat(4,1fr);gap:4px;margin-bottom:9px}.amc-tabs button{padding:8px 2px;font-size:10px}.amc-tabs button.selected{background:#1d4ed8}
    #amc-panel button{border:0;border-radius:6px;padding:8px 7px;background:#374151;color:#fff;cursor:pointer;font-weight:700;font-size:11px}#amc-panel button.active{background:#166534}#amc-panel button:disabled{opacity:.38;cursor:not-allowed}
    .amc-status{padding:8px;background:#0b1220;border-radius:7px;margin-bottom:9px;color:#bfdbfe}.amc-control-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:5px;margin:7px 0 9px}.amc-control-grid button{min-width:0;padding:8px 3px;font-size:10px;line-height:1.2;white-space:normal;overflow-wrap:anywhere}.amc-control-grid #amc-surrender{background:#92400e}.amc-control-grid #amc-disband,#amc-panel #amc-stop{background:#991b1b}
    .amc-grid{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin:10px 0}.amc-grid label{display:flex;flex-direction:column;gap:4px;color:#d1d5db;font-size:11px}#amc-panel input[type=number],#amc-panel input[type=text],#amc-panel select{width:100%;min-width:0;background:#0b1220;border:1px solid #4b5563;border-radius:5px;color:#fff;padding:6px}#amc-panel .amc-check{display:flex;flex-direction:row;align-items:center;gap:6px}
    .amc-section{border-top:1px solid #374151;padding-top:8px;margin-top:9px}.amc-section>b{display:block;margin-bottom:6px}.amc-member{display:grid;grid-template-columns:1fr auto;gap:4px;padding:6px 0;border-bottom:1px solid #273244}.amc-member small{color:#9ca3af}.amc-member label{white-space:nowrap;color:#86efac}.amc-member em{grid-column:1/-1;font-style:normal;color:#9ca3af;font-size:11px}#amc-log{max-height:220px;overflow:auto;background:#0b1220;border-radius:6px;padding:6px;font:11px/1.5 Consolas,monospace}#amc-log>div{padding:2px 0;border-bottom:1px solid #1f2937}.amc-log-error{color:#fca5a5}.amc-muted,.amc-foot{color:#9ca3af}.amc-foot{font-size:10px;margin-top:9px}
    @media(max-width:600px){.amc-control-grid{grid-template-columns:repeat(2,minmax(0,1fr))}.amc-grid{grid-template-columns:1fr}}
  `;
  document.head.appendChild(mazeStyle);

  // Theo dõi trực tiếp trang Mê Cung hiện tại (không còn iframe).
  installNativeGameObserver(PAGE);
  buildPanel();
  installBetterMessagesWatcher();
  // Poll chủ động 4 giây/lần; không cần mở khung chat Tông Môn trên trang Mê Cung.
  pollBetterMessages().catch(() => {});
  setInterval(() => {
    pollBetterMessages().catch(() => {});
    processPendingXinLinkRequests().catch(e => log('Lỗi xử lý yêu cầu Xin link: ' + e.message, 'error'));
  }, 4000);
  const floatingPanel = document.querySelector('#amc-panel');
  if (floatingPanel) {
    applyPosition(floatingPanel, cfg.panelPosition, { x: Math.max(8, window.innerWidth - 60), y: 100 });
    makeDraggable(floatingPanel, floatingPanel.querySelector('.amc-topbar'), 'panelPosition');
  }
  if (roomChatTimer) clearInterval(roomChatTimer);
  roomChatTimer = setInterval(syncRoomChat, 1800);
  refreshStatus().catch(() => {});
  log('Thần Vực Tông Auto Mê Cung v1.1.8 đã khởi động trực tiếp trên trang Mê Cung.');
  if (cfg.enabled && !loopStarted) { loopStarted = true; stopped = false; scheduleNext(1200); }
})();