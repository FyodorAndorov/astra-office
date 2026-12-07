(() => {
  const cfg = window.ASTRA_SITE_CONFIG || {
    githubRepo: '',
    version: '2.1.0',
    releaseTag: 'v2.1.0',
    fileName: 'Astra-Office-Setup-2.1.0.exe',
    fileSizeMB: '86.9 MB',
    sha256: '',
    changelog: [],
  };

  let changelogEntries = Array.isArray(cfg.changelog) ? [...cfg.changelog] : [];
  let activeFilter = 'all';
  let latestDownloadUrl = '';
  let latestVersion = cfg.version || '2.1.0';

  const I18N = {
    th: {
      'nav.suite': 'ชุดโปรแกรม',
      'nav.ecosystem': 'เครือ Astra',
      'nav.changelog': 'บันทึกการพัฒนา',
      'nav.install': 'วิธีติดตั้ง',
      'nav.download': 'ดาวน์โหลด',
      'upd.newTag': 'อัปเดตใหม่',
      'upd.viewLog': 'ดูบันทึกการพัฒนา',
      'upd.dlNow': 'ดาวน์โหลด',
      'upd.notifTitle': 'การแจ้งเตือนอัปเดต',
      'upd.allLog': 'ดูบันทึกการพัฒนาทั้งหมด',
      'hero.badge': `เวอร์ชัน ${cfg.version} พร้อมดาวน์โหลด • Windows 10/11 (64-bit) • ฟรี 100%`,
      'hero.title': 'ชุดซอฟต์แวร์สำนักงานยุคใหม่<br /><span class="grad-text">เอกสาร พรีเซนเทชัน และตารางคำนวณในชุดเดียว</span>',
      'hero.sub':
        'ครบทั้ง AstraDoc, AstraPresent และ AstraSheet ในดีไซน์สะอาดตาใช้งานง่าย รองรับการเปิดและส่งออกไฟล์มาตรฐานสากล .docx, .pptx, .ppsx, .xlsx และ PDF พร้อมฟอนต์ระบบ Windows ตัวติดตั้งไฟล์เดียว และระบบอัปเดตทันทีในตัวโปรแกรม',
      'hero.dlTitle': 'ดาวน์โหลด Astra Office สำหรับ Windows',
      'hero.releases': 'บันทึกการพัฒนา & รุ่นทั้งหมด',
      'hero.offline': 'ใช้งานออฟไลน์ 100%',
      'hero.noadmin': 'ติดตั้ง Per-User ไม่ติด UAC',
      'hero.autoUpdate': 'อัปเดตได้ทันทีในโปรแกรม',
      'hero.copy': 'คัดลอก',
      'hero.copied': 'คัดลอกแล้ว ✓',
      'hero.localNotice':
        'กำลังดูตัวอย่างบนเครื่อง — เมื่ออัปโหลดขึ้นโฮสต์ ปุ่มดาวน์โหลดและฟีดบันทึกการพัฒนาจะเชื่อมกับรุ่นล่าสุดอัตโนมัติทันที',
      'suite.title': 'ครบทั้ง 3 โปรแกรมสำนักงานหลัก ในไฟล์ติดตั้งเดียว',
      'suite.sub': 'ออกแบบให้ทำงานลื่นไหล สบายตา และรองรับไฟล์มาตรฐานสากลที่ใช้ร่วมกับผู้อื่นได้ทันที',
      'suite.docTag': 'โปรแกรมจัดการเอกสารครบวงจร',
      'suite.docDesc':
        'จัดหน้าเอกสารมาตรฐานสากล 11pt (8–72pt รวม 10.5pt) ดึงฟอนต์ระบบ Windows ได้ทุกตัว พร้อมผู้ช่วยบรรณานุกรม APA 7 ครบ 10 แหล่งที่มา โหมดกระดาษมืด และเปิด/ส่งออกไฟล์ .docx / PDF',
      'suite.presTag': 'สตูดิโองานนำเสนอและออกแบบกราฟิก',
      'suite.presDesc':
        'สร้างสไลด์ โปสเตอร์ และงานนำเสนอได้อย่างอิสระ รองรับการเปิดไฟล์ .pptx / .ppsx เข้ามาแก้ไขและนำเสนอได้ทันที พร้อมโหมดนำเสนอเต็มจอ ปากกา/เลเซอร์ และส่งออก .pptx / PNG 2×',
      'suite.sheetTag': 'โปรแกรมตารางคำนวณและวิเคราะห์ข้อมูล',
      'suite.sheetDesc':
        'จัดการตารางคำนวณ (11pt, แถว 24px) พร้อมผู้ช่วยสร้างสูตร (fx) แยกหมวดหมู่กว่า 65 ฟังก์ชัน แนะนำสูตรอัตโนมัติ ลาก Fill Handle กราฟเรียลไทม์ และเปิด/ส่งออก .xlsx / CSV',
      'eco.title': 'รองรับโปรแกรมอื่นๆ ในเครือ Astra ในอนาคต',
      'eco.sub': 'ในตัวติดตั้งสามารถเลือกจองโปรแกรมในเครือเพิ่มเติมล่วงหน้าได้ เพื่อรองรับการอัปเดตแบบโมดูลาร์',
      'eco.soon': 'เร็วๆ นี้',
      'eco.mail': 'อีเมล ปฏิทิน และตารางนัดหมายองค์กรแบบออฟไลน์',
      'eco.note': 'สมุดโน้ตและฐานความรู้ทีมแบบโมดูลาร์',
      'eco.pdf': 'แก้ไข รวมไฟล์ แปลงหน้า และลงนามเอกสาร PDF',
      'eco.cloud': 'ซิงค์และสำรองข้อมูลเอกสารเข้ารหัสข้ามอุปกรณ์',
      'log.title': 'บันทึกการพัฒนา & ประวัติอัปเดต',
      'log.sub': 'ติดตามความคืบหน้า ฟีเจอร์ใหม่ และการปรับปรุงในแต่ละเวอร์ชัน พร้อมเชื่อมต่อรุ่นอัปเดตล่าสุดอัตโนมัติ',
      'log.fAll': 'ทั้งหมด',
      'log.fNew': 'ฟีเจอร์ใหม่',
      'log.fImp': 'ปรับปรุง',
      'log.fFix': 'แก้ไขบั๊ก',
      'log.synced': 'แสดงบันทึกการพัฒนาล่าสุด',
      'log.latest': 'เวอร์ชันล่าสุด',
      'inst.title': 'ติดตั้งง่ายใน 3 ขั้นตอน พร้อมอัปเดตและถอนการติดตั้งได้สะอาด',
      'inst.sub': 'ไฟล์เดียวจบ เลือกโฟลเดอร์ได้ สร้างทางลัดอัตโนมัติ อัปเดตจากในโปรแกรมได้ทันที และไม่แตะต้องเอกสารงานของคุณ',
      'inst.s1Title': 'ดาวน์โหลดและดับเบิลคลิก',
      'inst.s1Desc':
        `เปิดไฟล์ ${cfg.fileName} (หาก Windows แจ้งเตือนไฟล์ใหม่ ให้กด More info → Run anyway)`,
      'inst.s2Title': 'เลือกโปรแกรม & ตำแหน่งติดตั้ง',
      'inst.s2Desc':
        'เลือกชุดโปรแกรมและโปรแกรมในเครือ ระบุโฟลเดอร์ปลายทาง พร้อมติ๊กสร้างทางลัดบน Desktop / Start Menu และเชื่อมโยงนามสกุลไฟล์',
      'inst.s3Title': 'อัปเดตในตัว หรือถอนการติดตั้งได้ทุกเมื่อ',
      'inst.s3Desc':
        'เมื่อมีเวอร์ชันใหม่สามารถกดปุ่มอัปเดตมุมขวาบนของโปรแกรมได้ทันที หรือถอนการติดตั้งผ่าน Windows Settings โดยเอกสารใน Documents\\Astra Office จะยังปลอดภัย',
      'req.title': 'ความต้องการของระบบ',
      'req.sub': 'ทำงานแบบ Native Desktop 100% บนเครื่อง ไม่ต้องต่ออินเทอร์เน็ตหลังติดตั้ง',
      'req.osLabel': 'ระบบปฏิบัติการ',
      'req.ramLabel': 'หน่วยความจำ (RAM)',
      'req.ramVal': '4 GB+ (แนะนำ 8 GB)',
      'req.diskLabel': 'พื้นที่ว่างในดิสก์',
      'req.diskVal': '~250 MB หลังติดตั้ง',
      'req.permLabel': 'สิทธิ์การติดตั้ง',
      'req.permVal': 'ผู้ใช้ทั่วไป (ไม่ต้องใช้ Admin)',
      'footer.dl': 'ดาวน์โหลด',
      'footer.log': 'บันทึกการพัฒนา',
      'footer.rel': 'รุ่นทั้งหมด',
      'footer.req': 'สเปกเครื่อง',
    },
    en: {
      'nav.suite': 'Suite',
      'nav.ecosystem': 'Ecosystem',
      'nav.changelog': 'Changelog',
      'nav.install': 'Install Guide',
      'nav.download': 'Download',
      'upd.newTag': 'NEW UPDATE',
      'upd.viewLog': 'View Changelog',
      'upd.dlNow': 'Download',
      'upd.notifTitle': 'Update Notifications',
      'upd.allLog': 'View full changelog',
      'hero.badge': `Version ${cfg.version} Available • Windows 10/11 (64-bit) • 100% Free`,
      'hero.title': 'Modern Unified Desktop Office Suite<br /><span class="grad-text">Documents, Presentations &amp; Spreadsheets in One</span>',
      'hero.sub':
        'AstraDoc, AstraPresent, and AstraSheet crafted with clean clarity. Open and export standard .docx, .pptx, .ppsx, .xlsx, and PDF files with system fonts, single-file setup, and instant in-app updates.',
      'hero.dlTitle': 'Download Astra Office for Windows',
      'hero.releases': 'Changelog & All Releases',
      'hero.offline': '100% Offline Ready',
      'hero.noadmin': 'Per-User Setup (No UAC)',
      'hero.autoUpdate': 'Instant In-App Updates',
      'hero.copy': 'Copy',
      'hero.copied': 'Copied ✓',
      'hero.localNotice':
        'Local preview mode — once hosted online, the download button and changelog feed automatically sync with your latest releases.',
      'suite.title': 'All 3 Core Office Apps in One Single Installer',
      'suite.sub': 'Fast, calm desktop design with broad compatibility for standard document formats.',
      'suite.docTag': 'Complete Document Processor',
      'suite.docDesc':
        'Standard 11pt document typography (8–72pt incl. 10.5pt), full Windows system fonts, 10-source APA 7th Reference Manager, Night Paper mode, and .docx / PDF import & export.',
      'suite.presTag': 'Presentation & Visual Design Studio',
      'suite.presDesc':
        'Create slides and visual decks freely. Open .pptx and .ppsx presentations directly for editing or fullscreen delivery with laser & pen tools, and export to .pptx / 2× PNG.',
      'suite.sheetTag': 'Spreadsheet & Data Analysis',
      'suite.sheetDesc':
        'Crisp 11pt grid (24px rows) with a categorized 65+ guided formula wizard (fx), live autocomplete, fill handle, real-time charts, and .xlsx / CSV support.',
      'eco.title': 'Modular Expansion for Future Astra Ecosystem Apps',
      'eco.sub': 'Reserve upcoming Astra apps directly inside the installer for seamless modular updates.',
      'eco.soon': 'Upcoming',
      'eco.mail': 'Unified offline-first desktop email and calendar client',
      'eco.note': 'Modular team notes and structured knowledge base',
      'eco.pdf': 'Edit, merge, annotate, and e-sign PDF documents',
      'eco.cloud': 'End-to-end encrypted cross-device document sync',
      'log.title': 'Development Log & Update History',
      'log.sub': 'Track every new feature, enhancement, and fix across versions with automatic live release sync.',
      'log.fAll': 'All',
      'log.fNew': 'New Features',
      'log.fImp': 'Improvements',
      'log.fFix': 'Bug Fixes',
      'log.synced': 'Showing latest development log',
      'log.latest': 'Latest',
      'inst.title': '3-Step Single-File Setup, Instant Updates & Clean Uninstall',
      'inst.sub': 'Choose your apps and folder, auto-create shortcuts, update inside the app anytime, and uninstall without touching your documents.',
      'inst.s1Title': 'Download & Double-Click',
      'inst.s1Desc': `Run ${cfg.fileName} (if Windows prompts for an indie app, click More info → Run anyway).`,
      'inst.s2Title': 'Choose Apps & Destination',
      'inst.s2Desc':
        'Pick core modules and upcoming Astra apps, select any install folder, and toggle Desktop/Start Menu shortcuts and file associations.',
      'inst.s3Title': 'Update In-App or Uninstall Anytime',
      'inst.s3Desc':
        'Click the top-right update button inside Astra Office whenever a new release arrives, or uninstall cleanly via Windows Settings while Documents\\Astra Office stays safe.',
      'req.title': 'System Requirements',
      'req.sub': '100% native desktop performance — zero internet required after installation.',
      'req.osLabel': 'Operating System',
      'req.ramLabel': 'Memory (RAM)',
      'req.ramVal': '4 GB+ (8 GB recommended)',
      'req.diskLabel': 'Disk Space',
      'req.diskVal': '~250 MB after install',
      'req.permLabel': 'Privileges',
      'req.permVal': 'Standard User (No Admin Needed)',
      'footer.dl': 'Download',
      'footer.log': 'Changelog',
      'footer.rel': 'All Releases',
      'footer.req': 'Requirements',
    },
  };

  let lang = localStorage.getItem('astra_site_lang') || 'th';
  let theme = localStorage.getItem('astra_site_theme') || 'dark';

  function compareSemver(a, b) {
    const pa = String(a || '0.0.0').replace(/^v/i, '').split('.').map((n) => parseInt(n, 10) || 0);
    const pb = String(b || '0.0.0').replace(/^v/i, '').split('.').map((n) => parseInt(n, 10) || 0);
    for (let i = 0; i < 3; i++) {
      if ((pa[i] || 0) > (pb[i] || 0)) return 1;
      if ((pa[i] || 0) < (pb[i] || 0)) return -1;
    }
    return 0;
  }

  function applyTheme(t) {
    theme = t;
    document.documentElement.setAttribute('data-theme', t);
    const ico = document.getElementById('theme-icon');
    if (ico) ico.textContent = t === 'dark' ? '☾' : '☀';
    localStorage.setItem('astra_site_theme', t);
  }

  function escapeHtml(s) {
    return String(s || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;');
  }

  function renderChangelog() {
    const container = document.getElementById('changelog-timeline');
    if (!container) return;
    const typeLabel = {
      new: lang === 'th' ? 'ใหม่' : 'NEW',
      improve: lang === 'th' ? 'ปรับปรุง' : 'IMPROVED',
      fix: lang === 'th' ? 'แก้ไข' : 'FIX',
    };

    const html = changelogEntries
      .map((entry, idx) => {
        const filteredItems = (entry.items || []).filter(
          (item) => activeFilter === 'all' || item.type === activeFilter
        );
        if (filteredItems.length === 0) return '';
        const title = lang === 'th' ? entry.titleTh || entry.titleEn : entry.titleEn || entry.titleTh;
        const badgeLatest =
          idx === 0 || entry.isLatest
            ? `<span class="cl-latest-pill">${I18N[lang]['log.latest']}</span>`
            : '';

        const itemsHtml = filteredItems
          .map(
            (it) => `
          <li>
            <span class="cl-tag ${it.type}">${typeLabel[it.type] || typeLabel.improve}</span>
            <span>${escapeHtml(lang === 'th' ? it.th || it.en : it.en || it.th)}</span>
          </li>`
          )
          .join('');

        return `
        <article class="cl-card ${idx === 0 ? 'latest' : ''}">
          <div class="cl-head">
            <div class="cl-ver-row">
              <span class="cl-ver">v${escapeHtml(entry.version)}</span>
              ${badgeLatest}
              <h3>${escapeHtml(title || '')}</h3>
            </div>
            <time class="cl-date">${escapeHtml(entry.date || '')}</time>
          </div>
          <ul class="cl-list">${itemsHtml}</ul>
        </article>`;
      })
      .filter(Boolean)
      .join('');

    container.innerHTML =
      html ||
      `<div class="cl-empty">${lang === 'th' ? 'ไม่มีรายการในหมวดหมู่นี้' : 'No entries in this category'}</div>`;
  }

  function renderUpdateNotifications() {
    const topEntry = changelogEntries[0];
    if (!topEntry) return;
    latestVersion = topEntry.version || cfg.version;
    const titleText = lang === 'th' ? topEntry.titleTh || topEntry.titleEn : topEntry.titleEn || topEntry.titleTh;

    const banner = document.getElementById('update-banner');
    const bannerText = document.getElementById('update-banner-text');
    const bannerDl = document.getElementById('update-banner-dl');
    const npVer = document.getElementById('np-version');
    const npSummary = document.getElementById('np-summary');
    const npList = document.getElementById('np-list');
    const npDl = document.getElementById('np-dl-btn');
    const dot = document.getElementById('notif-dot');

    if (bannerText) {
      bannerText.textContent =
        lang === 'th'
          ? `Astra Office v${latestVersion} — ${titleText}`
          : `Astra Office v${latestVersion} — ${titleText}`;
    }
    if (npVer) npVer.textContent = `v${latestVersion}`;
    if (npSummary) npSummary.textContent = titleText || '';
    if (npList) {
      npList.innerHTML = (topEntry.items || [])
        .slice(0, 3)
        .map((it) => `<li>${escapeHtml(lang === 'th' ? it.th || it.en : it.en || it.th)}</li>`)
        .join('');
    }
    if (latestDownloadUrl) {
      if (bannerDl) bannerDl.href = latestDownloadUrl;
      if (npDl) npDl.href = latestDownloadUrl;
    }

    const seenVer = localStorage.getItem('astra_seen_version') || '';
    const isUnread = !seenVer || compareSemver(latestVersion, seenVer) > 0;
    if (banner) banner.hidden = !isUnread;
    if (dot) dot.style.display = isUnread ? 'block' : 'none';
  }

  function applyLang(l) {
    lang = l;
    document.documentElement.lang = l;
    document.title =
      l === 'en'
        ? 'Astra Office — Download Unified Desktop Office Suite for Windows'
        : 'Astra Office — ดาวน์โหลดชุดโปรแกรมสำนักงานครบวงจรสำหรับ Windows';
    const dict = I18N[l] || I18N.th;
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (dict[key]) {
        if (dict[key].includes('<')) el.innerHTML = dict[key];
        else el.textContent = dict[key];
      }
    });
    const langBtn = document.getElementById('lang-toggle');
    if (langBtn) langBtn.textContent = l.toUpperCase();
    localStorage.setItem('astra_site_lang', l);
    renderChangelog();
    renderUpdateNotifications();
  }

  function detectGithubRepo() {
    if (cfg.githubRepo && cfg.githubRepo.includes('/')) return cfg.githubRepo.trim();
    const host = window.location.hostname || '';
    if (host.endsWith('.github.io')) {
      const owner = host.replace(/\.github\.io$/i, '');
      const segs = window.location.pathname.split('/').filter(Boolean);
      const repo = segs[0] || `${owner}.github.io`;
      return `${owner}/${repo}`;
    }
    return '';
  }

  function parseMarkdownBulletsToItems(body) {
    const lines = String(body || '')
      .split(/\r?\n/)
      .map((l) => l.trim())
      .filter((l) => /^[-*•]\s+/.test(l))
      .map((l) => l.replace(/^[-*•]\s+/, '').replace(/\*\*/g, ''));
    if (!lines.length) {
      return [{ type: 'improve', th: 'อัปเดตและปรับปรุงประสิทธิภาพระบบ', en: 'General update and improvements' }];
    }
    return lines.slice(0, 6).map((line) => {
      const lower = line.toLowerCase();
      const type = lower.includes('fix') || line.includes('แก้ไข') ? 'fix' : lower.includes('improve') || line.includes('ปรับปรุง') ? 'improve' : 'new';
      return { type, th: line, en: line };
    });
  }

  async function initDownloadAndLiveReleases() {
    const repo = detectGithubRepo();
    const primaryBtn = document.getElementById('primary-download-btn');
    const navBtn = document.getElementById('nav-download-btn');
    const relBtn = document.getElementById('releases-link');
    const footRel = document.getElementById('footer-releases');
    const metaEl = document.getElementById('download-meta');
    const noticeEl = document.getElementById('local-notice');
    const shaShort = document.getElementById('sha-short');
    const statusEl = document.getElementById('cl-live-status');

    if (shaShort && cfg.sha256 && cfg.sha256.length >= 16) {
      shaShort.textContent = `${cfg.sha256.slice(0, 8)}…${cfg.sha256.slice(-7)}`;
    }

    if (!repo) {
      latestDownloadUrl = `../release/${cfg.fileName}`;
      primaryBtn.href = latestDownloadUrl;
      primaryBtn.setAttribute('download', cfg.fileName);
      navBtn.href = '#download';
      if (noticeEl) noticeEl.hidden = false;
      renderUpdateNotifications();
      return;
    }

    const fallbackUrl = `https://github.com/${repo}/releases/latest/download/${cfg.fileName}`;
    const releasesPage = `https://github.com/${repo}/releases`;
    latestDownloadUrl = fallbackUrl;
    primaryBtn.href = fallbackUrl;
    navBtn.href = fallbackUrl;
    relBtn.href = '#changelog';
    footRel.href = releasesPage;
    footRel.target = '_blank';
    footRel.rel = 'noopener noreferrer';

    try {
      const res = await fetch(`https://api.github.com/repos/${repo}/releases?per_page=8`, {
        headers: { Accept: 'application/vnd.github+json' },
      });
      if (!res.ok) return;
      const releases = await res.json();
      if (!Array.isArray(releases) || releases.length === 0) return;

      const latest = releases[0];
      const tagClean = String(latest.tag_name || cfg.version).replace(/^v/i, '');
      const exeAsset = (latest.assets || []).find((a) => /\.exe$/i.test(a.name));

      const navVer = document.getElementById('nav-version');
      const footVer = document.getElementById('footer-version');
      if (navVer) navVer.textContent = `v${tagClean}`;
      if (footVer) footVer.textContent = `v${tagClean}`;

      if (exeAsset) {
        latestDownloadUrl = exeAsset.browser_download_url;
        primaryBtn.href = latestDownloadUrl;
        navBtn.href = latestDownloadUrl;
        const sizeMB = (exeAsset.size / (1024 * 1024)).toFixed(2);
        if (metaEl) metaEl.textContent = `${exeAsset.name} • ${sizeMB} MB`;

        if (typeof exeAsset.download_count === 'number' && exeAsset.download_count > 0) {
          const chip = document.getElementById('download-count-chip');
          const txt = document.getElementById('download-count-text');
          if (chip && txt) {
            txt.textContent = `${exeAsset.download_count.toLocaleString()} downloads`;
            chip.hidden = false;
          }
        }
      }

      // Prepend any newer GitHub releases not already listed in config.js changelog
      const existingVersions = new Set(changelogEntries.map((e) => String(e.version).replace(/^v/i, '')));
      const freshReleases = [];
      for (const rel of releases) {
        const v = String(rel.tag_name || '').replace(/^v/i, '');
        if (v && !existingVersions.has(v)) {
          freshReleases.push({
            version: v,
            date: (rel.published_at || '').slice(0, 10),
            isLatest: rel === latest,
            titleTh: rel.name || `Astra Office v${v}`,
            titleEn: rel.name || `Astra Office v${v}`,
            items: parseMarkdownBulletsToItems(rel.body),
          });
        }
      }
      if (freshReleases.length > 0) {
        changelogEntries = [...freshReleases, ...changelogEntries];
      }
      if (statusEl) {
        statusEl.textContent =
          lang === 'th' ? `ซิงค์อัปเดตสดแล้ว (v${tagClean})` : `Live release feed synced (v${tagClean})`;
      }
      renderChangelog();
      renderUpdateNotifications();
    } catch {
      renderUpdateNotifications();
    }
  }

  // Interactive Showcase Tabs
  const TAB_META = {
    doc: { title: 'รายงานโครงการประจำปี.astradoc — AstraDoc', badge: 'AstraDoc • 11pt' },
    present: { title: 'Pitch Deck 2026.astrapresent — AstraPresent', badge: 'AstraPresent • .pptx / .ppsx' },
    sheet: { title: 'งบประมาณประจำปี.astrasheet — AstraSheet', badge: 'AstraSheet • 65+ fx' },
    installer: { title: `Astra Office Installer v${cfg.version}`, badge: 'Single-File Setup' },
  };

  document.querySelectorAll('.sc-tab').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.getAttribute('data-tab');
      document.querySelectorAll('.sc-tab').forEach((b) => {
        b.classList.toggle('active', b === btn);
        b.setAttribute('aria-selected', b === btn ? 'true' : 'false');
      });
      document.querySelectorAll('.mock-pane').forEach((p) => {
        p.classList.toggle('active', p.getAttribute('data-pane') === id);
      });
      const m = TAB_META[id];
      if (m) {
        document.getElementById('mock-title').textContent = m.title;
        document.getElementById('mock-badge').textContent = m.badge;
      }
    });
  });

  // Changelog filters
  document.querySelectorAll('.cl-filter').forEach((btn) => {
    btn.addEventListener('click', () => {
      activeFilter = btn.getAttribute('data-filter') || 'all';
      document.querySelectorAll('.cl-filter').forEach((b) => b.classList.toggle('active', b === btn));
      renderChangelog();
    });
  });

  // Update banner dismiss & notification bell popover
  document.getElementById('update-banner-close')?.addEventListener('click', () => {
    localStorage.setItem('astra_seen_version', latestVersion);
    const banner = document.getElementById('update-banner');
    const dot = document.getElementById('notif-dot');
    if (banner) banner.hidden = true;
    if (dot) dot.style.display = 'none';
  });

  const notifBtn = document.getElementById('notif-btn');
  const notifPop = document.getElementById('notif-popover');
  notifBtn?.addEventListener('click', (e) => {
    e.stopPropagation();
    if (!notifPop) return;
    const willOpen = notifPop.hidden;
    notifPop.hidden = !willOpen;
    notifBtn.setAttribute('aria-expanded', willOpen ? 'true' : 'false');
    if (willOpen) {
      localStorage.setItem('astra_seen_version', latestVersion);
      const dot = document.getElementById('notif-dot');
      if (dot) dot.style.display = 'none';
    }
  });
  document.getElementById('np-view-all')?.addEventListener('click', () => {
    if (notifPop) notifPop.hidden = true;
  });
  document.addEventListener('click', (e) => {
    if (notifPop && !notifPop.hidden && !notifPop.contains(e.target) && e.target !== notifBtn) {
      notifPop.hidden = true;
      notifBtn?.setAttribute('aria-expanded', 'false');
    }
  });

  // Theme & Language toggles
  document.getElementById('theme-toggle')?.addEventListener('click', () => {
    applyTheme(theme === 'dark' ? 'light' : 'dark');
  });
  document.getElementById('lang-toggle')?.addEventListener('click', () => {
    applyLang(lang === 'th' ? 'en' : 'th');
  });

  // Copy SHA-256
  document.getElementById('copy-sha-btn')?.addEventListener('click', async () => {
    const status = document.getElementById('copy-sha-status');
    if (!cfg.sha256 || cfg.sha256 === 'PENDING_BUILD') return;
    try {
      await navigator.clipboard.writeText(cfg.sha256);
      if (status) {
        status.textContent = I18N[lang]['hero.copied'];
        setTimeout(() => {
          status.textContent = I18N[lang]['hero.copy'];
        }, 2000);
      }
    } catch {
      // ignore
    }
  });

  applyTheme(theme);
  applyLang(lang);
  initDownloadAndLiveReleases();
})();
