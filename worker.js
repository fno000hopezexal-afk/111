// ==========================================
// 全局配置控制中(账号密码请在 CF 环境变量中设置)
// ==========================================
const CONFIG = {
  title: "OpDrive",  //网盘显示名称

  // ========================================
  //功能开关
  enable_dl_count: true,  // 是否开启下载量统计（开启前需在 CF 绑定 DOWNLOAD_KV）
  // 权限开关
  guest_upload: true,      // 允许上传文件
  guest_download: true,    // 允许下载文件
  guest_new_folder: true,  // 允许新建文件夹
  guest_rename: true,      // 允许重命名
  guest_delete: true,      // 允许永久删除
  guest_share: false,      // 允许继续生成分享子链接
};
// ==========================================


// ====== 前端 UI 界面 ======
const HTML_UI = `
<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no">
  <title>${CONFIG.title}</title>
  
  <link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%233498db' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M6 4h12l4 8H2L6 4z'/%3E%3Cpath d='M2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6'/%3E%3Ccircle cx='17' cy='16' r='1.5' fill='%233498db' stroke='none'/%3E%3Ccircle cx='12' cy='16' r='1.5' fill='%233498db' stroke='none'/%3E%3C/svg%3E" type="image/svg+xml">
  
  <style>
    :root { --primary: #3498db; --bg-header: #2c3e50; --bg-main: #ffffff; --text-main: #333; --border: #e2e5e8; --hover-bg: #f4f8fb; }
    body[data-theme="green"] .name-text {
        color: #112215 !important;
        font-weight: 500;
    }
    body[data-theme="green"] .date-text {
        color: #385c41 !important;
        font-weight: 500;
    }
    body[data-theme="green"] .size-text {
        color: #1b3321 !important;
    }
    body[data-theme="green"] .file-icon {
        fill: #4c7859 !important;
    }
	body[data-theme="green"] .header-clock {
        color: #0b1d10 !important;
        text-shadow: none !important;
    }
    body[data-theme="green"] header {
        color: #0b1d10 !important;
    }
    body[data-theme="green"] .logout-btn {
        background: rgba(11, 29, 16, 0.08) !important;
        border: 1px solid #1b3a24 !important;
        color: #0b1d10 !important;
        font-weight: 500;
    }
    body[data-theme="green"] .logout-btn:hover {
        background: rgba(11, 29, 16, 0.15) !important;
    }
    body[data-theme="green"] {
        --primary: #5c8d6d; 
        --bg-header: #7ca386;
        --bg-main: #c7edcc;
        --text-main: #2b4a34;
        --border: #a8d5b1; 
        --hover-bg: #b5e3c0;
        background: #c7edcc;
    }
    body[data-theme="green"] main, body[data-theme="green"] .breadcrumb-container { background: var(--bg-main); }
    
    body[data-theme="green"] th, body[data-theme="green"] .action-bar { background: rgba(199, 237, 204, 0.95); }	
    * { box-sizing: border-box; -webkit-tap-highlight-color: transparent; }
    body { font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif; margin: 0; background: #f4f6f8; color: var(--text-main); min-height: 100vh; display: flex; flex-direction: column; }
    header { position: sticky; top: 0; height: 54px; background: var(--bg-header); display: flex; align-items: center; padding: 0 16px; color: white; flex-shrink: 0; justify-content: space-between; box-shadow: 0 2px 4px rgba(0,0,0,0.1); z-index: 1000;}
    .logo { font-size: 18px; font-weight: 600; cursor: pointer; display: flex; align-items: center; gap: 8px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;}
	.header-clock { position: absolute; left: 50%; transform: translateX(-50%); font-size: 18px; color: #ffffff; font-weight: 700; letter-spacing: 1.5px; pointer-events: none; text-shadow: 0 1px 3px rgba(0,0,0,0.3); }
    @media screen and (max-width: 600px) { .header-clock { display: none; } } /* 手机屏幕太小容易和按钮重叠，在手机端自动隐藏时间 */
    .guest-badge { background: #e74c3c; color: white; padding: 2px 6px; border-radius: 4px; font-size: 11px; font-style: normal; margin-left: 6px; display: none; white-space: nowrap;}
    .logout-btn { background: rgba(255,255,255,0.15); border: 1px solid rgba(255,255,255,0.3); color: white; padding: 6px 12px; border-radius: 4px; cursor: pointer; font-size: 13px; transition: 0.2s; white-space: nowrap;}
    
    .main-container { display: flex; flex: 1; padding: 8px; flex-direction: column; }
    main { flex: 1; display: flex; flex-direction: column; background: white; border: 1px solid var(--border); border-radius: 6px; position: relative; box-shadow: 0 1px 3px rgba(0,0,0,0.05); }
    
    .breadcrumb-container { padding: 12px 16px; background: white; border-bottom: 1px solid var(--border); font-size: 14px; color: #555; display: flex; justify-content: space-between; align-items: center; overflow-x: auto; white-space: nowrap; border-top-left-radius: 6px; border-top-right-radius: 6px;}
    .breadcrumb a { color: var(--primary); background-color: rgba(52, 152, 219, 0.1); padding: 5px 12px; border-radius: 6px; text-decoration: none; cursor: pointer; font-weight: 600; transition: all 0.2s ease; display: inline-block; }
    .breadcrumb a:hover { background-color: var(--primary); color: white; box-shadow: 0 2px 6px rgba(52, 152, 219, 0.3); }
    
    #progressContainer { height: 4px; width: 100%; background: transparent; display: none; }
    #progressBar { height: 100%; width: 0%; background-color: var(--primary); transition: width 0.2s ease-out; }
    .progress-active {
        background-image: linear-gradient(45deg, rgba(255,255,255,0.25) 25%, transparent 25%, transparent 50%, rgba(255,255,255,0.25) 50%, rgba(255,255,255,0.25) 75%, transparent 75%, transparent);
        background-size: 20px 20px;
        animation: progress-stripes 1s linear infinite;
    }
    @keyframes progress-stripes { 0% { background-position: 20px 0; } 100% { background-position: 0 0; } }

    .action-bar { position: sticky; top: 54px; height: 50px; background: rgba(250,250,250,0.95); backdrop-filter: blur(8px); -webkit-backdrop-filter: blur(8px); border-bottom: 1px solid var(--border); display: flex; align-items: center; flex-shrink: 0; padding: 0 8px; overflow-x: auto; z-index: 900;}
    .action-group { display: flex; align-items: center; height: 100%; padding: 0 4px; }
    .action-group:not(:last-child) { border-right: 1px solid var(--border); }
    .action-btn { background: transparent; border: none; border-radius: 4px; color: #555; height: 38px; min-width: 38px; padding: 0 10px; cursor: pointer; display: flex; align-items: center; justify-content: center; transition: 0.1s; gap: 4px; font-size: 13px;}
    .action-btn:hover { background: #e9ecef; color: #222; }
    .action-btn-icon { width: 18px; height: 18px; fill: currentColor; }
    
    .icon-upload { fill: #7f8c8d; } .icon-download { fill: #95a5a6; } .icon-new { fill: #3498db; } .icon-select { fill: #7f8c8d; } .icon-delete { fill: #e74c3c; } .icon-share { fill: #9b59b6; } .icon-rename { fill: #f39c12; }

    .file-list-container { flex: 1; overflow-y: auto; -webkit-overflow-scrolling: touch; }
    table { width: 100%; border-collapse: collapse; table-layout: fixed; }
    
    .meta-col { width: 150px; text-align: right; padding-right: 30px !important; }
    .date-text { font-size: 12px; color: #95a5a6; margin-bottom: 4px; font-weight: normal; }
    .size-text { font-size: 13px; color: #555; font-weight: 500; }

    th { position: sticky; top: 104px; text-align: left; padding: 12px 16px; font-size: 12px; font-weight: 600; color: #7f8c8d; border-bottom: 1px solid var(--border); background: rgba(255,255,255,0.95); backdrop-filter: blur(8px); -webkit-backdrop-filter: blur(8px); z-index: 800; }
    td { padding: 12px 16px; border-bottom: 1px solid var(--border); font-size: 14px; color: #444; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
    
    tr.file-row { transition: background 0.1s; cursor: pointer; }
    tr.file-row:hover { background-color: var(--hover-bg); }
    tr.file-row.selected { background-color: #ebf5fb; } 

    .name-wrapper { display: flex; align-items: center; gap: 12px; position: relative; }
    .file-icon { width: 24px; height: 24px; fill: #bdc3c7; flex-shrink: 0; }
    .folder-icon { fill: #95a5a6; }
    .name-text { overflow: hidden; text-overflow: ellipsis; flex: 1; color: #333; pointer-events: none;}
    
    .checkbox-col { padding-left: 16px; text-align: center; width: 48px; }
    input[type="checkbox"] { width: 18px; height: 18px; cursor: pointer; pointer-events: none; }

    #dropZone { display: none; position: absolute; top: 0; left: 0; right: 0; bottom: 0; background: rgba(255,255,255,0.95); z-index: 1000; border: 3px dashed var(--primary); align-items: center; justify-content: center; flex-direction: column; color: var(--primary); }
    #dropZone.dragover { display: flex; }
    #dropZone svg { width: 64px; height: 64px; margin-bottom: 10px; }

    .hidden-by-config { display: none !important; }
    body.guest-mode .admin-only-btn { display: none !important; }
    
    @media screen and (max-width: 600px) {
        td { padding: 14px 10px; }
        .action-bar { padding: 0; }
        .action-btn { min-width: 44px; padding: 0; } 
        .meta-col { width: 95px; padding-right: 12px !important; }
        .date-text { font-size: 11px; margin-bottom: 2px;}
        .size-text { font-size: 12px; }
    }
	.dl-badge {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        margin-left: 12px;
        padding: 2px 6px;
        background: #ebf5fb;
        color: #2980b9;
        border-radius: 4px;
        font-size: 11px;
        font-weight: 700;
        border: 1px solid #d6eaf8;
        letter-spacing: 0.5px;
    }
    body[data-theme="green"] .dl-badge {
        background: rgba(92, 141, 109, 0.15);
        color: #385c41;
        border-color: rgba(92, 141, 109, 0.3);
    }
  </style>
</head>
<body>
  <svg style="display: none;">
    <symbol id="icon-folder" viewBox="0 0 24 24"><path d="M10 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V8c0-1.1-.9-2-2-2h-8l-2-2z"/></symbol>
    <symbol id="icon-file" viewBox="0 0 24 24"><path d="M14 2H6c-1.1 0-1.99.9-1.99 2L4 20c0 1.1.89 2 1.99 2H18c1.1 0 2-.9 2-2V8l-6-6zm2 16H8v-2h8v2zm0-4H8v-2h8v2zm-3-5V3.5L18.5 9H13z"/></symbol>
    <symbol id="icon-upload" viewBox="0 0 24 24"><path d="M9 16h6v-6h4l-7-7-7 7h4v6zm-4 2h14v2H5v-2z"/></symbol>
    <symbol id="icon-download" viewBox="0 0 24 24"><path d="M19 9h-4V3H9v6H5l7 7 7-7zM5 18v2h14v-2H5z"/></symbol>
    <symbol id="icon-new" viewBox="0 0 24 24"><path d="M14 2H6c-1.1 0-1.99.9-1.99 2L4 20c0 1.1.89 2 1.99 2H18c1.1 0 2-.9 2-2V8l-6-6zM6 20V4h7v5h5v11H6z"/></symbol>
    <symbol id="icon-select" viewBox="0 0 24 24"><path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-9 14l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/></symbol>
    <symbol id="icon-delete" viewBox="0 0 24 24"><path d="M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6v12zM19 4h-3.5l-1-1h-5l-1 1H5v2h14V4z"/></symbol>
    <symbol id="icon-rename" viewBox="0 0 24 24"><path d="M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25z"/></symbol>
    <symbol id="icon-share" viewBox="0 0 24 24"><path d="M18 16.08c-.76 0-1.44.3-1.96.77L8.91 12.7c.05-.23.09-.46.09-.7s-.04-.47-.09-.7l7.05-4.11c.54.5 1.25.81 2.04.81 1.66 0 3-1.34 3-3s-1.34-3-3-3-3 1.34-3 3c0 .24.04.47.09.7L8.04 9.81C7.5 9.31 6.79 9 6 9c-1.66 0-3 1.34-3 3s1.34 3 3 3c.79 0 1.5-.31 2.04-.81l7.12 4.16c-.05.21-.08.43-.08.65 0 1.61 1.31 2.92 2.92 2.92 1.61 0 2.92-1.31 2.92-2.92s-1.31-2.92-2.92-2.92z"/></symbol>
  </svg>

  <header>
    <div class="logo" onclick="loadFolder(GUEST_MODE ? VIRTUAL_BASE : '/')" title="返回首页">
      ${CONFIG.title} 
    </div>
    <div id="bjClock" class="header-clock"></div>
    <div style="display: flex; gap: 10px;">
        <button class="logout-btn" onclick="toggleTheme()" title="切换主题">护眼</button>
        <button class="logout-btn admin-only-btn" onclick="logout()">退出登录</button>
    </div>
  </header>

  <div class="main-container">
    <main ondragover="handleDragOver(event)" ondragleave="handleDragLeave(event)" ondrop="handleDrop(event)">
      <div id="dropZone" class="cfg-upload">
        <svg class="icon-upload"><use href="#icon-upload"/></svg>
        <span>松开鼠标，上传到当前目录</span>
      </div>

      <div class="breadcrumb-container">
        <div class="breadcrumb" id="breadcrumb"></div>
        <div style="font-size:12px; color:#aaa; font-weight: bold;" id="statusText"></div>
      </div>
      
      <div id="progressContainer">
        <div id="progressBar"></div>
      </div>

      <div class="action-bar" id="actionBar">
        <div class="action-group default-actions">
          <input type="file" id="fileInput" multiple style="display:none" onchange="uploadFiles(this.files)">
          <button class="action-btn cfg-upload" onclick="document.getElementById('fileInput').click()" title="上传文件">
            <svg class="action-btn-icon icon-upload"><use href="#icon-upload"/></svg> <span class="hide-on-mobile">上传</span>
          </button>
          <button class="action-btn cfg-new_folder" onclick="createFolder()" title="新建文件夹">
            <svg class="action-btn-icon icon-new"><use href="#icon-new"/></svg> <span class="hide-on-mobile">新建文件夹</span>
          </button>
        </div>
        
        <div class="action-group selection-actions" style="display:none;">
          <button class="action-btn cfg-share single-only" onclick="shareSelected()" title="分享">
            <svg class="action-btn-icon icon-share"><use href="#icon-share"/></svg>
          </button>
          <button class="action-btn cfg-download" onclick="downloadSelected()" title="下载">
            <svg class="action-btn-icon icon-download"><use href="#icon-download"/></svg>
          </button>
          <button class="action-btn cfg-rename single-only" onclick="renameSelected()" title="重命名">
            <svg class="action-btn-icon icon-rename"><use href="#icon-rename"/></svg>
          </button>
          <button class="action-btn cfg-delete" onclick="deleteSelected()" title="删除">
            <svg class="action-btn-icon icon-delete"><use href="#icon-delete"/></svg>
          </button>
        </div>

        <div class="action-group" style="margin-left: auto; border-right: none;">
          <button class="action-btn" onclick="emptyTrash()" title="清空回收站" style="display:none; color: #e74c3c;" id="trashBtn">
            <svg class="action-btn-icon icon-delete"><use href="#icon-delete"/></svg> <span class="hide-on-mobile">清空回收站</span>
          </button>
          
          <button class="action-btn" onclick="toggleAllBtn()" title="全选 / 取消全选" id="selectAllBtn">
            <svg class="action-btn-icon icon-select"><use href="#icon-select"/></svg> <span id="selectedCountText" style="margin-left: 4px; font-size: 13px;"></span>
          </button>
        </div>
      </div>

      <div class="file-list-container">
        <table>
          <tbody id="fileList"></tbody>
        </table>
      </div>
    </main>
  </div>

  <script>
    if (localStorage.getItem('opdrive_theme') === 'green') {
        document.body.setAttribute('data-theme', 'green');
    }

    // 切换主题函数
    function toggleTheme() {
        const body = document.body;
        if (body.getAttribute('data-theme') === 'green') {
            body.removeAttribute('data-theme');
            localStorage.removeItem('opdrive_theme');
        } else {
            body.setAttribute('data-theme', 'green');
            localStorage.setItem('opdrive_theme', 'green');
        }
    }
    const GUEST_MODE = __GUEST_MODE__;
    let VIRTUAL_BASE = '__VIRTUAL_BASE__'; 
    let REAL_BASE = '__REAL_BASE__'; 
    const APP_CONFIG = ${JSON.stringify(CONFIG)};
    
    if (VIRTUAL_BASE.endsWith('/')) VIRTUAL_BASE = VIRTUAL_BASE.slice(0, -1);
    if (REAL_BASE.endsWith('/')) REAL_BASE = REAL_BASE.slice(0, -1);
    let sharedFolderName = '首页';
    
	if (GUEST_MODE && REAL_BASE && REAL_BASE !== '/') {
        let realParts = REAL_BASE.split('/').filter(Boolean);
        if (realParts.length > 0) {
            sharedFolderName = decodeURIComponent(realParts[realParts.length - 1]);
        }
        document.querySelector('.logo').innerText = sharedFolderName;
        document.title = sharedFolderName;
    }
	
    if (GUEST_MODE) document.body.classList.add('guest-mode');

    const canUpload    = GUEST_MODE ? APP_CONFIG.guest_upload : true;
    const canDownload  = GUEST_MODE ? APP_CONFIG.guest_download : true;
    const canNewFolder = GUEST_MODE ? APP_CONFIG.guest_new_folder : true;
    const canDelete    = GUEST_MODE ? APP_CONFIG.guest_delete : true;
    const canRename    = GUEST_MODE ? APP_CONFIG.guest_rename : true;
    const canShare     = GUEST_MODE ? APP_CONFIG.guest_share : true;

    var hideElements = function(selector) {
        var els = document.querySelectorAll(selector);
        for(var i=0; i<els.length; i++) els[i].classList.add('hidden-by-config');
    };
    if(!canUpload) hideElements('.cfg-upload');
    if(!canDownload) hideElements('.cfg-download');
    if(!canNewFolder) hideElements('.cfg-new_folder');
    if(!canDelete) hideElements('.cfg-delete');
    if(!canRename) hideElements('.cfg-rename');
    if(!canShare) hideElements('.cfg-share');

    if(!canUpload && !canDownload && !canNewFolder && !canDelete && !canRename && !canShare) {
        document.getElementById('actionBar').style.display = 'none';
        hideElements('.checkbox-col');
    }

    async function emptyTrash() {
        if (!confirm("警告：确定要彻底清空 OpenDrive 回收站吗？")) return;
        try {
            setStatus('正在登录并请求清空...');
            document.getElementById('trashBtn').style.pointerEvents = 'none'; // 防手抖连点
            
            const res = await apiFetch('/?action=empty_trash', { method: 'POST' });
            if (!res.ok) {
                const err = await res.text();
                throw new Error(err);
            }
            
            setStatus('');
            loadFolder(currentPath, false, true); // 清理完成后刷新一下当前目录
        } catch(e) {
            alert("清理失败: " + e.message);
            setStatus('');
        } finally {
            document.getElementById('trashBtn').style.pointerEvents = 'auto';
        }
    }
    let currentPath = GUEST_MODE ? VIRTUAL_BASE : '/';
    let isAllSelected = false;

    async function logout() {
       try { await fetch('/api/admin_logout', { method: 'POST' }); } catch(e){}
       location.reload();
    }

    function apiFetch(url, options) { return fetch(url, options || {}); }
    function setStatus(text) { document.getElementById('statusText').innerText = text; }

    function renderBreadcrumb(path) {
      let displayPath = path;
      if (GUEST_MODE) displayPath = path.substring(VIRTUAL_BASE.length) || '/';
      const parts = displayPath.split('/').filter(Boolean);
      let html = '<a onclick="loadFolder(\\'' + (GUEST_MODE ? VIRTUAL_BASE : '/') + '\\')">' + (GUEST_MODE ? sharedFolderName : APP_CONFIG.title) + '</a>';
      let buildPath = GUEST_MODE ? VIRTUAL_BASE : '';
      for(let i=0; i<parts.length; i++) {
        buildPath += '/' + parts[i];
        html += ' <span style="margin:0 5px; color:#ccc;">/</span> ';
        html += '<a onclick="loadFolder(\\'' + buildPath + '\\')">' + decodeURIComponent(parts[i]) + '</a>';
      }
      document.getElementById('breadcrumb').innerHTML = html;
    }

    async function loadFolder(path, pushState, forceRefresh = false) { // 新增 forceRefresh 参数
      if (typeof pushState === 'undefined') pushState = true;
      if (path.charAt(path.length - 1) !== '/') path += '/';
      currentPath = path;
      
      if (!GUEST_MODE) {
          const trashBtn = document.getElementById('trashBtn');
          if (trashBtn) {
              trashBtn.style.display = (currentPath === '/') ? 'flex' : 'none';
          }
      }

      if (pushState) {
          if (window.location.pathname !== path) {
              history.pushState({path: path}, '', path);
          }
      }

      renderBreadcrumb(path);
      isAllSelected = false; 
      setStatus('加载中...');
      
      try {
        const reqHeaders = { 'Depth': '1' };
        if (forceRefresh) reqHeaders['X-Bypass-Cache'] = 'true';
        
        const res = await apiFetch(path, { method: 'PROPFIND', headers: reqHeaders });
        // -----------------------------------------------------------
        
        if (!res.ok) {
           if(res.status === 401) { alert("认证已过期，请重新登录。"); logout(); return; }
           throw new Error('HTTP ' + res.status);
        }
        
        const xmlText = await res.text();
        const xml = new DOMParser().parseFromString(xmlText, "text/xml");
        const responses = xml.getElementsByTagNameNS("*", "response");
        
        let html = '';
        for (let i = 0; i < responses.length; i++) {
          const r = responses[i];
          const hrefNode = r.getElementsByTagNameNS("*", "href")[0];
          let href = new URL(hrefNode.textContent, window.location.origin).pathname; 
          try { href = decodeURIComponent(href); } catch(e) {}
          if (href.charAt(href.length - 1) === '/') href = href.slice(0, -1);
          
          if (GUEST_MODE && href.indexOf(REAL_BASE) === 0) {
              let sub = href.substring(REAL_BASE.length);
              if (sub && sub.charAt(0) !== '/') sub = '/' + sub;
              sub = sub.replace(new RegExp('/+', 'g'), '/');
              href = VIRTUAL_BASE + sub;
          } else if (GUEST_MODE && !href.startsWith(VIRTUAL_BASE)) {
              href = VIRTUAL_BASE + (href.startsWith('/') ? href : '/' + href);
          }

          let currentPathNormalized = currentPath.charAt(currentPath.length - 1) === '/' ? currentPath.slice(0, -1) : currentPath;
          if (href === currentPathNormalized || href === '') continue;

          const nameNode = r.getElementsByTagNameNS("*", "displayname")[0];
          let parts = href.split('/');
          let name = nameNode ? nameNode.textContent : decodeURIComponent(parts[parts.length - 1] || '');
          const isDir = r.getElementsByTagNameNS("*", "collection").length > 0;
          
          const lenNode = r.getElementsByTagNameNS("*", "getcontentlength")[0];
          let sizeStr = '';
          if (lenNode && !isDir) {
            let bytes = parseInt(lenNode.textContent);
            if(bytes < 1024) sizeStr = bytes + ' B';
            else if(bytes < 1048576) sizeStr = (bytes/1024).toFixed(1) + ' KB';
            else sizeStr = (bytes/1048576).toFixed(1) + ' MB';
          }

          const modNode = r.getElementsByTagNameNS("*", "getlastmodified")[0];
          let dateStr = '';
          if (modNode && modNode.textContent) {
              let d = new Date(modNode.textContent);
              if (!isNaN(d.getTime())) {
                  let y = d.getFullYear();
                  let m = ('0' + (d.getMonth() + 1)).slice(-2);
                  let day = ('0' + d.getDate()).slice(-2);
                  dateStr = y + '-' + m + '-' + day;
              }
          }
          
          html += '<tr class="file-row" onclick="handleRowClick(\\'' + isDir + '\\', \\'' + href + '\\', this, event)">';
          html += '<td class="checkbox-col"><input type="checkbox" class="file-cb" value="' + href + '"></td>';
          
          html += '<td>';
          html += '<div class="name-wrapper">';
          const iconClass = isDir ? 'file-icon folder-icon' : 'file-icon';
          const iconId = isDir ? '#icon-folder' : '#icon-file';
          html += '<svg class="' + iconClass + '"><use href="' + iconId + '"/></svg>';
          html += '<span class="name-text" title="' + name + '">' + name + '</span>';
          html += '</div></td>';
          
          html += '<td class="meta-col">';
          if (dateStr) html += '<div class="date-text">' + dateStr + '</div>';
          if (isDir) {
              html += '<div class="size-text">-</div>';
          } else {
              html += '<div class="size-text">' + sizeStr;
              if (APP_CONFIG.enable_dl_count) {
                  html += '<span class="dl-badge" data-path="' + href + '" style="opacity: 0; transition: opacity 0.3s ease;"><svg viewBox="0 0 24 24" style="width:12px; height:12px; margin-right:4px; vertical-align:-2px; stroke:currentColor; stroke-width:3; fill:none; stroke-linecap:round; stroke-linejoin:round;"><line x1="12" y1="3" x2="12" y2="21"></line><polyline points="21 12 12 21 3 12"></polyline></svg>0</span>';
              }
              html += '</div>';
          }
          
          html += '</td></tr>';
        }
        document.getElementById('fileList').innerHTML = html;
        updateRowSelection();
        setStatus('');
        window.dispatchEvent(new Event('resize')); 
		if (APP_CONFIG.enable_dl_count) {
            let dlBadges = document.querySelectorAll('.dl-badge');
            let filePaths = Array.from(dlBadges).map(el => el.getAttribute('data-path'));
            if (filePaths.length > 0) {
                apiFetch('/api/dlcount', { 
                    method: 'POST', 
                    headers: { 'Content-Type': 'application/json' }, 
                    body: JSON.stringify({paths: filePaths}) 
                })
                .then(res => res.json())
                .then(data => {
                    dlBadges.forEach(el => {
                        let p = el.getAttribute('data-path');
                        let count = data[p] ? data[p] : 0;
                        el.innerHTML = '<svg viewBox="0 0 24 24" style="width:12px; height:12px; margin-right:4px; vertical-align:-2px; stroke:currentColor; stroke-width:3; fill:none; stroke-linecap:round; stroke-linejoin:round;"><line x1="12" y1="3" x2="12" y2="21"></line><polyline points="21 12 12 21 3 12"></polyline></svg>' + count;
                        el.style.opacity = '1';
                    });
                }).catch(() => {
                    dlBadges.forEach(el => el.style.opacity = '1');
                });
            }
        }
      } catch (e) { setStatus(''); alert('读取错误: ' + e.message); }
    }

    function handleRowClick(isDir, href, rowElement, event) {
      var isCheckboxClick = false;
      var target = event.target;
      while(target && target !== rowElement) {
          if((target.className && typeof target.className === 'string' && target.className.indexOf('checkbox-col') !== -1) || target.tagName === 'INPUT') {
              isCheckboxClick = true; break;
          }
          target = target.parentNode;
      }

      if (isCheckboxClick) {
          var cb = rowElement.querySelector('.file-cb');
          if (cb && event.target.tagName !== 'INPUT') { cb.checked = !cb.checked; }
          updateRowSelection();
          return;
      }

      if (isDir === 'true') {
         loadFolder(href); 
      } else {
         var cb2 = rowElement.querySelector('.file-cb');
         if(cb2) { cb2.checked = !cb2.checked; updateRowSelection(); } 
      }
    }

    function updateRowSelection() {
      let selectedCount = 0;
      var rows = document.querySelectorAll('.file-row');
      for(var i=0; i<rows.length; i++) {
        var cb = rows[i].querySelector('.file-cb');
        if(cb && cb.checked) {
            rows[i].classList.add('selected');
            selectedCount++;
        } else {
            rows[i].classList.remove('selected');
        }
      }

      const defActions = document.querySelector('.default-actions');
      const selActions = document.querySelector('.selection-actions');
      const sglBtns = document.querySelectorAll('.single-only');
      const txt = document.getElementById('selectedCountText');

      if(selectedCount === 0) {
          defActions.style.display = 'flex';
          selActions.style.display = 'none';
          txt.innerText = '';
          document.getElementById('selectAllBtn').style.background = 'transparent';
          isAllSelected = false;
      } else {
          defActions.style.display = 'none';
          selActions.style.display = 'flex';
          txt.innerText = selectedCount;
          document.getElementById('selectAllBtn').style.background = '#e2e5e8';
          
          for(var j=0; j<sglBtns.length; j++) {
              if(!sglBtns[j].classList.contains('hidden-by-config')) {
                  sglBtns[j].style.display = (selectedCount === 1) ? 'flex' : 'none';
              }
          }
      }
    }

    function toggleAllBtn() {
      isAllSelected = !isAllSelected;
      var cbs = document.querySelectorAll('.file-cb');
      for(var i=0; i<cbs.length; i++) cbs[i].checked = isAllSelected;
      updateRowSelection();
    }

    function downloadSingle(href, event) {
      if(event) event.stopPropagation();
      if(!canDownload) return alert("下载功能已被禁用");
      var parts = href.split('/');
      var name = decodeURIComponent(parts[parts.length - 1] || 'download');
      
      var a = document.createElement('a'); 
      a.href = '/api/download' + href; 
      a.download = name; 
      
      document.body.appendChild(a); 
      a.click(); 
      document.body.removeChild(a);
    }

    function downloadSelected() {
      if(!canDownload) return alert("下载功能已被禁用");
      const cbs = document.querySelectorAll('.file-cb:checked');
      if(cbs.length === 0) return alert("请勾选文件！");
      for(var i=0; i<cbs.length; i++) {
         downloadSingle(cbs[i].value);
      }
      toggleAllBtn(); if(isAllSelected) toggleAllBtn(); 
    }

    async function shareSelected() {
      const cb = document.querySelector('.file-cb:checked');
      if(!cb) return;
      try {
        setStatus('生成中...');
        const res = await apiFetch('/?action=share', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ path: cb.value }) });
        if(!res.ok) throw new Error();
        const data = await res.json();
        prompt("分享链接已生成，复制发送即可：", data.link);
        cb.checked = false; updateRowSelection(); setStatus('');
      } catch(e) { alert("生成失败！"); setStatus(''); }
    }

    async function deleteSelected() {
        const cbs = document.querySelectorAll('.file-cb:checked');
        if (cbs.length === 0) return alert('请先选择要删除的项目');
        
        if (confirm('确定要永久删除选中的 ' + cbs.length + ' 个项目吗？不可恢复！')) {
            let successCount = 0;
            let failCount = 0;
            
            for(var i=0; i<cbs.length; i++) {
                setStatus('正在删除: ' + (i+1) + ' / ' + cbs.length);
                try {
                    const res = await apiFetch(cbs[i].value, { method:'DELETE' });
                    if (res.ok) {
                        successCount++;
                    } else {
                        failCount++;
                        console.error('删除失败:', cbs[i].value, res.status);
                    }
                } catch (err) {
                    failCount++;
                    console.error('删除异常:', err);
                }
            }
            
            if (failCount > 0) {
                alert('执行完毕！\\n✅ 成功删除: ' + successCount + ' 个\\n❌ 删除失败: ' + failCount + ' 个\\n\\n失败原因可能是网络不稳定，请刷新页面后重试。');
            } else {
                setStatus('✅ 删除成功');
            }
            
            loadFolder(currentPath, false, true);
        }
    }

    async function renameSelected() {
      const cb = document.querySelector('.file-cb:checked');
      if(!cb) return;
      const oldPath = cb.value;
      const parts = oldPath.split('/');
      const oldName = decodeURIComponent(parts[parts.length - 1] || '');
      const newName = prompt("重命名为:", oldName);
      if (!newName || newName === oldName) return;
      try {
        setStatus('正在重命名...');
        const newPath = currentPath + encodeURIComponent(newName);
        const destUrl = window.location.origin + newPath;
        const res = await apiFetch(oldPath, { method: 'MOVE', headers: { 'Destination': destUrl } });
        if (res.ok) loadFolder(currentPath, false, true);
        else {
           const errTxt = await res.text();
           throw new Error(errTxt.substring(0, 80));
        }
      } catch(e) { alert("重命名失败: " + e.message); setStatus(''); }
    }

    function uploadFiles(files) {
      if (!files.length) return;
      
      const blockedExts = ['txt','odt','doc','docx','rtf','xlsx','xlsm','xlsb','xls','lnk','wps'];
      
      for(var j=0; j<files.length; j++) {
          if (files[j].size > 104857600) {
              alert('[' + files[j].name + '] 体积过大！\\n由于网络限制，单次上传不能超过 100MB，请分卷压缩或选择小文件。');
              document.getElementById('fileInput').value = ''; 
              return; 
          }

          if (GUEST_MODE) {
              const ext = files[j].name.split('.').pop().toLowerCase();
              if (blockedExts.includes(ext)) {
                  alert('[' + files[j].name + '] 禁止上传此类文档格式！');
                  document.getElementById('fileInput').value = ''; 
                  return; 
              }
          }
      }
      
      const progCont = document.getElementById('progressContainer');
      const progBar = document.getElementById('progressBar');
      progCont.style.display = 'block';
      progBar.classList.remove('progress-active');
      setStatus('正在准备上传...');

      let target = currentPath;
      if (target.charAt(target.length - 1) === '/') target = target.slice(0, -1);

      const uploadSingleFile = function(file, retryCount = 0) {
          return new Promise(function(resolve, reject) {
              var xhr = new XMLHttpRequest();
              xhr.open('PUT', target + '/' + encodeURIComponent(file.name), true);
              
              xhr.upload.onprogress = function(e) {
                  if (e.lengthComputable) {
                      var percent = Math.floor((e.loaded / e.total) * 100);
                      if (percent >= 99) {
                          progBar.style.width = '100%';
                          progBar.classList.add('progress-active');
                          setStatus('正在写入云盘，请勿关闭页面...');
                      } else {
                          progBar.style.width = percent + '%';
                          progBar.classList.remove('progress-active');
                          setStatus('上传中: ' + percent + '%');
                      }
                  }
              };
              
              xhr.onload = function() {
                  progBar.classList.remove('progress-active');
                  if (xhr.status >= 200 && xhr.status < 300) { 
                      setStatus('上传完成!');
                      resolve(); 
                  } else if ((xhr.status === 429 || xhr.status === 502 || xhr.status === 503) && retryCount < 3) {
                      setStatus('网络拥挤，正在进行第 ' + (retryCount + 1) + ' 次重试...');
                      setTimeout(() => {
                          uploadSingleFile(file, retryCount + 1).then(resolve).catch(reject);
                      }, 1500 * Math.pow(2, retryCount));
                  } else if (xhr.status === 413) { 
                      reject(new Error('文件过大，超出 Cloudflare 限制')); 
                  } else { 
                      reject(new Error('HTTP ' + xhr.status)); 
                  }
              };
              
              xhr.onerror = function() { 
                  if (retryCount < 3) {
                      setStatus('连接抖动，正在进行第 ' + (retryCount + 1) + ' 次重试...');
                      setTimeout(() => {
                          uploadSingleFile(file, retryCount + 1).then(resolve).catch(reject);
                      }, 1500 * Math.pow(2, retryCount));
                  } else {
                      progBar.classList.remove('progress-active');
                      reject(new Error('网络错误，连接中断')); 
                  }
              };
              xhr.send(file);
          });
      };

      const processUploads = async function() {
          for(var i=0; i<files.length; i++) {
              try {
                  // --- 新增：同名文件覆盖检测开始 ---
                  const filePath = target + '/' + encodeURIComponent(files[i].name);
                  setStatus('正在检查冲突: ' + files[i].name);
                  const checkRes = await apiFetch(filePath, { method: 'PROPFIND', headers: { 'Depth': '0' } });
                  
                  // 207 或 200 代表文件已存在
                  if (checkRes.status === 207 || checkRes.status === 200) {
                      if (!confirm('⚠️ 发现同名文件：[' + files[i].name + ']\\n文件已存在，是否覆盖？')) {
                          continue; // 用户选择取消，直接跳过当前文件
                      }
                  }

                  await uploadSingleFile(files[i]);
              } catch(e) {
                  alert('[' + files[i].name + '] 上传失败: ' + e.message);
              }
          }

          setTimeout(function() {
              progCont.style.display = 'none';
              progBar.style.width = '0%';
              document.getElementById('fileInput').value = ''; 
              loadFolder(currentPath, false, true);
          }, 300);
      };

      processUploads();
    }

    async function createFolder() {
      const folderName = prompt("输入新建文件夹名称:");
      if (!folderName) return;
      try {
        setStatus('正在创建...');
        await apiFetch(currentPath + encodeURIComponent(folderName) + '/', { method: 'MKCOL' });
        loadFolder(currentPath, false, true);
      } catch(e) { alert("创建失败"); setStatus(''); }
    }

    function handleDragOver(e) { if(!canUpload) return; e.preventDefault(); document.getElementById('dropZone').style.display='flex'; }
    function handleDragLeave(e) { if(!canUpload) return; e.preventDefault(); document.getElementById('dropZone').style.display='none'; }
    function handleDrop(e) { if(!canUpload) return; e.preventDefault(); document.getElementById('dropZone').style.display='none'; uploadFiles(e.dataTransfer.files); }

    window.addEventListener('popstate', function(event) {
        let targetPath = window.location.pathname;
        if (GUEST_MODE && targetPath.indexOf(VIRTUAL_BASE) !== 0) {
            targetPath = VIRTUAL_BASE;
        }
        loadFolder(targetPath, false);
    });

    let initPath = window.location.pathname;
    if (GUEST_MODE && initPath.indexOf(VIRTUAL_BASE) !== 0) {
        initPath = VIRTUAL_BASE;
    }
    if (!initPath) initPath = '/';
    loadFolder(initPath, false);
	function startBeijingClock() {
        const clockEl = document.getElementById('bjClock');
        if (!clockEl) return;
        
        setInterval(function() {
            // 获取当前设备的本地时间
            const d = new Date();
            // 计算 UTC 时间，然后强制加上 8 小时的毫秒数转换为北京时间
            const utc = d.getTime() + (d.getTimezoneOffset() * 60000);
            const bjTime = new Date(utc + (3600000 * 8));
            
            const y = bjTime.getFullYear();
            const m = String(bjTime.getMonth() + 1).padStart(2, '0');
            const day = String(bjTime.getDate()).padStart(2, '0');
            const h = String(bjTime.getHours()).padStart(2, '0');
            const min = String(bjTime.getMinutes()).padStart(2, '0');
            const s = String(bjTime.getSeconds()).padStart(2, '0');
            
            clockEl.innerText = y + '-' + m + '-' + day + ' ' + h + ':' + min + ':' + s;
        }, 1000);
    }
    // 启动时钟
    startBeijingClock();
  </script>
</body>
</html>
`;

// ====== Worker 后端与路由网关 ======

function encodeBase64UrlSafe(str) {
    const rawB64 = btoa(unescape(encodeURIComponent(str)));
    return rawB64.replace(/\+/g, '-').replace(/\//g, '_').replace(/=/g, '');
}

function decodeBase64UrlSafe(b64Safe) {
    let rawB64 = b64Safe.replace(/-/g, '+').replace(/_/g, '/');
    while (rawB64.length % 4 !== 0) rawB64 += '=';
    return decodeURIComponent(escape(atob(rawB64)));
}

async function signString(text, secret) {
    const encoder = new TextEncoder();
    const key = await crypto.subtle.importKey(
        'raw', 
        encoder.encode(secret),
        { name: 'HMAC', hash: 'SHA-256' },
        false, 
        ['sign']
    );
    const signature = await crypto.subtle.sign('HMAC', key, encoder.encode(text));
    return Array.from(new Uint8Array(signature)).map(b => b.toString(16).padStart(2, '0')).join('');
}

async function signStringLegacy(text, secret) {
    const encoder = new TextEncoder();
    const data = encoder.encode(text + secret);
    const hashBuffer = await crypto.subtle.digest('SHA-256', data);
    const hashArray = Array.from(new Uint8Array(hashBuffer));
    return hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
}


async function createToken(secret, days = 7) {
    const exp = Math.floor(Date.now() / 1000) + (days * 86400);
    const payloadObj = { exp, iat: Math.floor(Date.now() / 1000) };
    const payload = encodeBase64UrlSafe(JSON.stringify(payloadObj));
    const sig = await signString(payload, secret);
    return `${payload}.${sig}`;
}

async function verifyToken(token, secret) {
    if (!token) return false;
    const tokenParts = token.split('.');
    if (tokenParts.length !== 2) return false;

    const expectedSig = await signString(tokenParts[0], secret);
    if (tokenParts[1] !== expectedSig) return false;

    try {
        const payload = JSON.parse(decodeBase64UrlSafe(tokenParts[0]));
        if (payload.exp < Math.floor(Date.now() / 1000)) return false;
        return true;
    } catch(e) {
        return false;
    }
}

function getDLKey(user, path) {
    if (!path) path = "unknown";
    let cleanPath = path.replace(/\/+/g, '/').replace(/\/+$/, '');
    try { cleanPath = decodeURIComponent(cleanPath); } catch(e) {}
    return "dl:" + (user || '').trim() + ":" + cleanPath;
}

async function isAdmin(request, env) {
    if (!env.ADMIN_PASS) return true;
    const cookie = request.headers.get('Cookie');
    if (!cookie) return false;
    
    const match = cookie.match(/(?:^| )opdrive_token=([^;]+)/);
    if (!match) return false;

    return await verifyToken(match[1], env.ADMIN_PASS);
}

let cachedSession = null;

async function getSession(env) {
    if(cachedSession && cachedSession.exp > Date.now()) {
        return cachedSession.id;
    }

    const loginRes = await fetch("https://dev.opendrive.com/api/v1/session/login.json", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username: env.USER.trim(), passwd: env.PASS.trim() })
    });

    if(!loginRes.ok) throw new Error("API 登录失败，请检查账号密码");

    const data = await loginRes.json();
    cachedSession = {
        id: data.SessionID,
        exp: Date.now() + 25 * 60 * 1000
    };
    return cachedSession.id;
}

async function fetchWithRetry(url, options, maxRetries = 2) {
    let attempt = 0;
    while(attempt <= maxRetries) {
        try {
            const res = await fetch(url, options);
            if(res.ok) return res;
            if([502,503,504,429].includes(res.status)) {
                attempt++;
                if(attempt > maxRetries) return res;
                await new Promise(r => setTimeout(r, 1500 * Math.pow(2, attempt-1)));
                continue;
            }
            return res;
        } catch(e) {
            if(attempt < maxRetries) {
                attempt++;
                await new Promise(r => setTimeout(r, 1500 * Math.pow(2, attempt-1)));
                continue;
            }
            throw e;
        }
    }
}

export default {
  async fetch(request, env, ctx) {
    if (!env.USER || !env.PASS || !env.ADMIN_PASS) {
        return new Response("严重配置错误：请在 CF 后台的 Variables 面板中设置 USER, PASS 和 ADMIN_PASS！", { status: 500 });
    }

    const url = new URL(request.url);
    let rawPath = decodeURIComponent(url.pathname);
    
    if (rawPath.includes('..')) {
        return new Response("安全警告：检测到非法目录攻击！", { status: 403 });
    }
    if (request.method === 'POST' && rawPath === '/api/admin_login') {
        const body = await request.json();
        if (body.password === env.ADMIN_PASS) {
            const token = await createToken(env.ADMIN_PASS, 7);
            
            return new Response(JSON.stringify({success: true}), {
                status: 200,
                headers: {
                    'Content-Type': 'application/json',
                    'Set-Cookie': `opdrive_token=${token}; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=604800`
                }
            });
        }
        return new Response(JSON.stringify({success: false}), { status: 401 });
    }

    if (request.method === 'POST' && rawPath === '/api/admin_logout') {
        return new Response(JSON.stringify({success: true}), {
            status: 200,
            headers: {
                'Content-Type': 'application/json',
                'Set-Cookie': `opdrive_token=; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=0`
            }
        });
    }
    let forceDownload = false;
    
    if (rawPath.startsWith('/api/download')) {
        forceDownload = true;
        rawPath = rawPath.substring(13);
    }
    if (url.searchParams.has('download')) forceDownload = true;

    let path = rawPath;
    let isGuest = false;
    let virtualBase = "";
    let realBase = "";
    let targetWebdavPath = path;

    if (path.startsWith('/s/')) {
        const parts = path.split('/');
        const token = parts[2]; 
        let subpath = parts.slice(3).join('/'); 

        if (!token) return new Response("无效的分享链接", {status: 403});

        const sig = token.slice(-64); // 截取最后 64 位作为签名
        const b64Safe = token.slice(0, -64); // 前面的是 Base64 路径
        
        try {
            const expectedSigNew = await signString(b64Safe, env.ADMIN_PASS);
            const expectedSigLegacy = await signStringLegacy(b64Safe, env.ADMIN_PASS);
            if (sig === expectedSigNew || sig === expectedSigLegacy) {
                realBase = decodeBase64UrlSafe(b64Safe);
            } else {
                return new Response("分享签名不匹配", {status: 403});
            }
        } catch(e) {
            return new Response("链接解析异常", {status: 500});
        }

        virtualBase = `/s/${token}`;
        
        let cleanRealBase = realBase.endsWith('/') ? realBase.slice(0, -1) : realBase;
        targetWebdavPath = cleanRealBase;
        if (subpath) targetWebdavPath += '/' + subpath;
        if (path.endsWith('/')) targetWebdavPath += '/';
        
        isGuest = true;

        const method = request.method;
        if (method === 'PUT') {
            if (!CONFIG.guest_upload) return new Response("访客上传禁用", {status: 403});
            
            const blockedExts = ['txt','odt','doc','docx','rtf','xlsx','xlsm','xlsb','xls','lnk','wps'];
            const ext = path.split('.').pop().toLowerCase();
            if (blockedExts.includes(ext)) {
                return new Response("禁止上传此类文件！", {status: 403});
            }
        }
        if (method === 'MKCOL' && !CONFIG.guest_new_folder) return new Response("访客新建禁用", {status: 403});
        if (method === 'DELETE' && !CONFIG.guest_delete) return new Response("访客删除禁用", {status: 403});
        if (method === 'MOVE' && !CONFIG.guest_rename) return new Response("访客重命名禁用", {status: 403});
        if (method === 'GET' && !CONFIG.guest_download && !request.headers.get('Accept')?.includes('text/html') && !forceDownload) return new Response("访客下载禁用", {status: 403});
        if (method === 'POST' && url.searchParams.get('action') === 'share') return new Response("访客禁止生成分享链接", {status: 403});
    } 
    else if (rawPath !== '/api/dlcount') {
        const hasAdminAuth = await isAdmin(request, env);
        if (!hasAdminAuth) {
            if (request.headers.get('Accept')?.includes('text/html') && !forceDownload) {
                             
                return new Response(`
                <meta charset="utf-8">
                <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1">
                <style>body{background:#f4f6f8; font-family:-apple-system, sans-serif; display:flex; justify-content:center; align-items:center; height:100vh; margin:0;} .box{background:white; padding:32px; border-radius:12px; box-shadow:0 8px 24px rgba(0,0,0,0.08); text-align:center; width:90%; max-width:320px;} input{padding:14px; width:100%; box-sizing:border-box; margin-bottom:20px; border:1px solid #ddd; border-radius:6px; font-size:16px; outline:none; transition:0.2s;} input:focus{border-color:#3498db; box-shadow:0 0 0 3px rgba(52,152,219,0.2);} button{padding:14px 20px; width:100%; background:#2c3e50; color:white; border:none; border-radius:6px; cursor:pointer; font-size:16px; font-weight:bold; transition:0.2s;} button:hover{background:#1a252f;}</style>
                <body>
                  <div class="box">
                    <h3 style="margin-top:0; color:#2c3e50;">OpDrive管理</h3>
                    <input type="password" id="pwd" placeholder="请输入管理员密码" onkeydown="if(event.keyCode===13)login()">
                    <button onclick="login()">安全登入</button>
                  </div>
                  <script>
                    async function login() {
                      var pass = document.getElementById('pwd').value;
                      if(!pass) return;
                      const btn = document.querySelector('button');
                      btn.innerText = '验证中...';
                      btn.style.pointerEvents = 'none';
                      try {
                          const res = await fetch('/api/admin_login', {
                              method: 'POST',
                              headers: {'Content-Type': 'application/json'},
                              body: JSON.stringify({password: pass})
                          });
                          if(res.ok) { location.reload(); }
                          else { alert('密码错误！请重新输入。'); }
                      } catch(e) { alert('网络错误'); }
                      btn.innerText = '安全登入';
                      btn.style.pointerEvents = 'auto';
                    }
                  </script>
                </body>`, {headers: {'Content-Type': 'text/html;charset=UTF-8'}});
            }
            return new Response("Unauthorized", {status: 401});
        }
    }
    if (request.method === 'POST' && url.searchParams.get('action') === 'empty_trash') {
        if (isGuest) return new Response("访客无权操作回收站", {status: 403});
        
        try {
            let sessionId = await getSession(env);
            
            let trashRes = await fetchWithRetry(`https://dev.opendrive.com/api/v1/folder/trash.json/${sessionId}`, {
                method: "DELETE",
                headers: { "Content-Type": "application/json" }
            });

            if (trashRes.status === 401) {
                cachedSession = null; 
                sessionId = await getSession(env);
                trashRes = await fetchWithRetry(`https://dev.opendrive.com/api/v1/folder/trash.json/${sessionId}`, {
                    method: "DELETE",
                    headers: { "Content-Type": "application/json" }
                });
            }
            
            if (!trashRes.ok) {
                const errTxt = await trashRes.text();
                throw new Error("API 服务器响应异常: " + errTxt.substring(0, 100));
            }
            
            return new Response(JSON.stringify({success: true}), {headers: {"Content-Type": "application/json"}});
            
        } catch (e) {
            return new Response(e.message, {status: 500});
        }
    }
    // ==========================================
	
    if (request.method === 'POST' && url.searchParams.get('action') === 'share') {
        const body = await request.json();
        let shareTarget = body.path;
        if (isGuest && shareTarget.indexOf(virtualBase) === 0) {
            let sub = shareTarget.substring(virtualBase.length);
            if(sub && sub.charAt(0) !== '/') sub = '/' + sub;
            shareTarget = realBase + sub;
        }

        const b64Safe = encodeBase64UrlSafe(shareTarget);
        const sig = await signString(b64Safe, env.ADMIN_PASS); 
        const link = `${url.origin}/s/${b64Safe}${sig}`;
        return new Response(JSON.stringify({link}), {headers: {"Content-Type": "application/json"}});
    }
    if (request.method === 'POST' && rawPath === '/api/dlcount') {
        if (!env.DOWNLOAD_KV) return new Response(JSON.stringify({}), {headers: {"Content-Type": "application/json"}});
        try {
            const body = await request.json();
            let results = {};
            
            if (body.paths && Array.isArray(body.paths)) {
                await Promise.all(body.paths.map(async (originalPath) => {
                    let lookupPath = originalPath;

                    if (lookupPath.startsWith('/s/')) {
                        const parts = lookupPath.split('/');
                        const tokenPart = parts[2];
                        if (tokenPart && parts.length > 2) {
                            const b64Safe = tokenPart.slice(0, -64);
                            try {
                                let realBase = decodeBase64UrlSafe(b64Safe);
                                realBase = realBase.replace(/\/+$/, '');
                                const subPath = parts.slice(3).join('/');
                                lookupPath = realBase;
                                if (subPath) {
                                    lookupPath += '/' + subPath;
                                }
                            } catch(e) {
                                console.error("decode share path error", e);
                            }
                        }
                    }
                    const key = getDLKey(env.USER, lookupPath);
                    const val = await env.DOWNLOAD_KV.get(key);
                    results[originalPath] = val !== null ? parseInt(val) : 0;
                }));
            }
            return new Response(JSON.stringify(results), {headers: {"Content-Type": "application/json"}});
        } catch(e) {
            console.error("dlcount error:", e);
            return new Response("{}", {status: 200, headers: {"Content-Type": "application/json"}});
        }
    }
	
    const accept = request.headers.get('Accept') || '';
    if (request.method === 'GET' && accept.includes('text/html') && !forceDownload) {
        let html = HTML_UI
            .replace(/__GUEST_MODE__/g, isGuest ? 'true' : 'false')
            .replace(/__VIRTUAL_BASE__/g, virtualBase)
            .replace(/__REAL_BASE__/g, realBase);
            
        const uiHeaders = new Headers({
            'Content-Type': 'text/html;charset=UTF-8',
            'X-Robots-Tag': 'noindex, nofollow, noarchive',
            'X-Frame-Options': 'DENY'
        });
        
        return new Response(html, { headers: uiHeaders });
    }
    if (request.method === 'PUT') {
        const contentLength = request.headers.get('content-length');
        if (contentLength && parseInt(contentLength, 10) > 104857600) {
            return new Response("安全拦截：上传文件体积超过 100MB 限制！", { status: 413 });
        }
        const decodedPath = decodeURIComponent(url.pathname);
        const fileName = decodedPath.split('/').pop();
        if (fileName && fileName.includes('.')) {
            const ext = fileName.split('.').pop().toLowerCase();
            const blockedExts = ['exe', 'bat', 'sh', 'php', 'txt', 'odt', 'doc', 'docx', 'rtf', 'xlsx', 'xlsm', 'xlsb', 'xls', 'lnk', 'wps'];
            if (blockedExts.includes(ext)) {
                return new Response("安全拦截：禁止上传此类受限格式的文件！", { status: 403 });
            }
        }
    }
	

    const targetUrlObj = new URL(`https://webdav.opendrive.com${targetWebdavPath}${url.search}`);
    targetUrlObj.searchParams.delete('download');
    const targetUrl = targetUrlObj.toString();
    
    const authHeader = "Basic " + btoa(unescape(encodeURIComponent(`${env.USER.trim()}:${env.PASS.trim()}`)));
    
    const headers = new Headers();
    headers.set("Authorization", authHeader);
    headers.set("Host", "webdav.opendrive.com");
    const uaPool = [
        "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
        "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
        "Mozilla/5.0 (Windows NT 10.0; Win64; x64; rv:121.0) Gecko/20100101 Firefox/121.0",
        "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.2 Safari/605.1.15",
        "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/119.0.0.0 Safari/537.36"
    ];
    headers.set("User-Agent", uaPool[Math.floor(Math.random() * uaPool.length)]);

    const safeHeaders = ['depth', 'content-type', 'content-length', 'range', 'overwrite', 'if-match', 'if-none-match'];
    for (let [k, v] of request.headers.entries()) {
        if (safeHeaders.includes(k.toLowerCase())) {
            headers.set(k, v);
        }
    }

    let dest = request.headers.get("Destination");
    if (dest) {
      try {
        let destUrl = new URL(dest);
        let destPath = decodeURIComponent(destUrl.pathname);
        
        if (destPath.includes('..')) {
            return new Response("安全警告：检测到非法目录穿越攻击！", { status: 403 });
        }
        
        if (destPath.startsWith('/api/download')) {
            destPath = destPath.substring(13);
        }

        if (isGuest && destPath.indexOf(virtualBase) === 0) {
            let subDest = destPath.substring(virtualBase.length);
            if (subDest && subDest.charAt(0) !== '/') subDest = '/' + subDest;
            let cleanRealBase = realBase.endsWith('/') ? realBase.slice(0, -1) : realBase;
            destPath = cleanRealBase + subDest;
        }
        
        destUrl.pathname = destPath.split('/').map(p => encodeURIComponent(p)).join('/');
        destUrl.hostname = "webdav.opendrive.com";
        destUrl.protocol = "https:";
        destUrl.port = "443";
        headers.set("Destination", destUrl.toString());
      } catch(e) {
        headers.set("Destination", `https://webdav.opendrive.com${dest}`);
      }
    }

    try {
      const fetchOptions = {
          method: request.method,
          headers: headers,
          redirect: "follow"
      };
      
      if (request.method !== 'GET' && request.method !== 'HEAD') {
          fetchOptions.body = request.body;
          fetchOptions.duplex = "half"; 
      }
      if (request.method === 'PROPFIND') {
          const bypassCache = request.headers.get('X-Bypass-Cache') === 'true';
          const cache = caches.default;
          const cacheKeyUrl = new URL(targetUrl);
          cacheKeyUrl.searchParams.set('auth', authHeader.substring(0, 20));
          const cacheKey = new Request(cacheKeyUrl.toString(), { method: 'GET' });
          let cachedResponse = bypassCache ? null : await cache.match(cacheKey);
          if (cachedResponse) {
              return new Response(cachedResponse.body, cachedResponse);
          }

          const response = await fetch(targetUrl, fetchOptions);
          if (response.ok) {
              const responseToCache = new Response(response.clone().body, response);
              responseToCache.headers.set('Cache-Control', 's-maxage=10');
              ctx.waitUntil(cache.put(cacheKey, responseToCache));
          }
          return new Response(response.body, response);
      }

      let response;
      let retries = 0;
      const maxRetries = 2;
      while (retries <= maxRetries) {
          response = await fetch(targetUrl, fetchOptions);
          
          if (response.ok || response.status === 401 || response.status === 404) {
              break;
          }
		  if (fetchOptions.body) {
              break; 
          }
          if ([429, 502, 503, 504].includes(response.status) && retries < maxRetries) {
              retries++;
              await new Promise(res => setTimeout(res, 1500 * Math.pow(2, retries - 1)));
              continue;
          }
          break; 
      }
      
      if (!response.ok && response.status !== 401 && response.status !== 404) {
          const errText = await response.text();
          return new Response(`WebDAV API: HTTP ${response.status} | ${errText.substring(0, 100)}`, { status: response.status });
      }
	  
	  if (request.method === 'DELETE' && response.ok) {
          if (env.DOWNLOAD_KV && ctx && ctx.waitUntil) {
              const key = getDLKey(env.USER, targetWebdavPath);
              ctx.waitUntil(env.DOWNLOAD_KV.delete(key));
          }
      }

      if (request.method === 'GET' && forceDownload && response.ok) {
          if (env.DOWNLOAD_KV && ctx && ctx.waitUntil) {
              const key = getDLKey(env.USER, targetWebdavPath);
              
              ctx.waitUntil((async () => {
                  let current = await env.DOWNLOAD_KV.get(key);
                  let count = current ? parseInt(current) : 0;
                  await env.DOWNLOAD_KV.put(key, String(count + 1));
              })());
          }

          const newHeaders = new Headers(response.headers);
          const filename = decodeURIComponent(path.split('/').pop() || 'download');
          newHeaders.set('Content-Disposition', `attachment; filename*=UTF-8''${encodeURIComponent(filename)}`);
          newHeaders.set('Content-Type', 'application/octet-stream');
          return new Response(response.body, { status: response.status, headers: newHeaders });
      }

      return new Response(response.body, response);
    } catch (e) {
      return new Response(`CF Network Error: ${e.message}`, { status: 500 });
    }
  }
};
