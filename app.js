(() => {
  const cfg = window.ASTRA_SITE_CONFIG || {
    githubRepo: '',
    version: '2.0.0',
    releaseTag: 'v2.0.0',
    fileName: 'Astra-Office-Setup-2.0.0.exe',
    fileSizeMB: '86.89 MB',
    sha256: '66B7F184093631FFC3CA1B5BA6B0D7CD9BF154F8DA9D7B9A92857C0E1FB05114',
  };

  const I18N = {
    th: {
      'nav.suite': 'ชุดโปรแกรม',
      'nav.ecosystem': 'เครือ Astra',
      'nav.install': 'วิธีติดตั้ง',
      'nav.req': 'สเปกเครื่อง',
      'nav.download': 'ดาวน์โหลด',
      'hero.badge': `เวอร์ชัน ${cfg.version} พร้อมดาวน์โหลด • Windows 10/11 (64-bit) • ฟรี 100%`,
      'hero.title': 'ชุดออฟฟิศครบวงจรสไตล์ macOS<br /><span class="grad-text">แทนที่ Word, PowerPoint และ Excel</span>',
      'hero.sub':
        'ทำงานเอกสาร พรีเซนเทชัน และสเปรดชีตได้ครบจบในชุดเดียว รองรับไฟล์ .docx, .pptx, .xlsx, PDF และฟอนต์ Windows ปรับขนาดฟอนต์อิงตามมาตรฐาน Microsoft Office พร้อมตัวติดตั้งไฟล์เดียวแบบไม่ต้องใช้สิทธิ์ Admin',
      'hero.dlTitle': 'ดาวน์โหลดสำหรับ Windows',
      'hero.releases': 'รุ่นทั้งหมด & วิธีติดตั้ง',
      'hero.offline': 'ใช้งานออฟไลน์ 100%',
      'hero.noadmin': 'ติดตั้ง Per-User ไม่ติด UAC',
      'hero.copy': 'คัดลอก',
      'hero.copied': 'คัดลอกแล้ว ✓',
      'hero.localNotice':
        'กำลังดูตัวอย่างบนเครื่อง — เมื่ออัปโหลดขึ้น GitHub Pages + GitHub Releases ปุ่มดาวน์โหลดจะเชื่อมไฟล์ .exe อัตโนมัติทันที',
      'suite.title': 'ครบทั้ง 3 โปรแกรมสำนักงานหลัก ในไฟล์ติดตั้งเดียว',
      'suite.sub': 'ออกแบบให้ทำงานลื่นไหลเหมือน macOS และเข้ากันได้กับมาตรฐานไฟล์และขนาดฟอนต์ของ Microsoft Office',
      'suite.docTag': 'แทนที่ Microsoft Word',
      'suite.docDesc':
        'จัดการเอกสารครบวงจร ฟอนต์มาตรฐาน Word 11pt (8–72pt รวม 10.5pt) ดึงฟอนต์ Windows ได้ทุกตัว พร้อมผู้ช่วยบรรณานุกรม APA 7 ครบ 10 แหล่งที่มา โหมดกระดาษมืด และส่งออก .docx / PDF',
      'suite.presTag': 'แทนที่ PowerPoint & Canva',
      'suite.presDesc':
        'สตูดิโอออกแบบสไลด์และกราฟิกที่รวมความยืดหยุ่นแบบ Canva กับขนาดฟอนต์มาตรฐาน PowerPoint (10–96pt) พร้อมเทมเพลต โหมดนำเสนอเต็มจอ ปากกา/เลเซอร์ และส่งออก .pptx / PNG 2×',
      'suite.sheetTag': 'แทนที่ Microsoft Excel',
      'suite.sheetDesc':
        'ตารางคำนวณมาตรฐาน Excel (11pt, แถว 24px) พร้อมผู้ช่วยสร้างสูตร (fx) แยกหมวดหมู่กว่า 65 สูตร แนะนำสูตรอัตโนมัติ ลาก Fill Handle กราฟเรียลไทม์ และรองรับ .xlsx / CSV',
      'eco.title': 'รองรับโปรแกรมอื่นๆ ในเครือ Astra ในอนาคต',
      'eco.sub': 'ในตัวติดตั้งสามารถเลือกจองโปรแกรมในเครือเพิ่มเติมล่วงหน้าได้ เพื่อรองรับการอัปเดตแบบโมดูลาร์ในอนาคต',
      'eco.soon': 'เร็วๆ นี้',
      'eco.mail': 'อีเมล ปฏิทิน และตารางนัดหมายองค์กรแบบออฟไลน์',
      'eco.note': 'สมุดโน้ตและฐานความรู้ทีมสไตล์ Notion',
      'eco.pdf': 'แก้ไข รวมไฟล์ แปลงหน้า และลงนามเอกสาร PDF',
      'eco.cloud': 'ซิงค์และสำรองข้อมูลเอกสารเข้ารหัสข้ามอุปกรณ์',
      'inst.title': 'ติดตั้งง่ายใน 3 ขั้นตอน และถอนการติดตั้งได้อย่างสะอาด',
      'inst.sub': 'ไฟล์เดียวจบ เลือกโฟลเดอร์ได้ สร้างชอร์ตคัตอัตโนมัติ และไม่แตะต้องเอกสารงานของคุณเมื่อถอนการติดตั้ง',
      'inst.s1Title': 'ดาวน์โหลดและดับเบิลคลิก',
      'inst.s1Desc':
        'เปิดไฟล์ Astra-Office-Setup-2.0.0.exe (หาก Windows SmartScreen แจ้งเตือน กด More info → Run anyway เนื่องจากเป็นซอฟต์แวร์อิสระ)',
      'inst.s2Title': 'เลือกโปรแกรม & ตำแหน่งติดตั้ง',
      'inst.s2Desc':
        'เลือกชุด Office และโปรแกรมในเครือ ระบุโฟลเดอร์ปลายทาง พร้อมติ๊กสร้างชอร์ตคัตบน Desktop / Start Menu และเชื่อมโยงนามสกุลไฟล์',
      'inst.s3Title': 'เปิดใช้งาน หรือถอนการติดตั้งได้ทุกเมื่อ',
      'inst.s3Desc':
        'ใช้งานได้ทันที และสามารถถอนการติดตั้งผ่าน Windows Settings → Installed Apps หรือ Start Menu โดยเอกสารใน Documents\\Astra Office จะยังปลอดภัย',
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
      'footer.rel': 'GitHub Releases',
      'footer.req': 'สเปกเครื่อง',
    },
    en: {
      'nav.suite': 'Apps',
      'nav.ecosystem': 'Ecosystem',
      'nav.install': 'Install Guide',
      'nav.req': 'Requirements',
      'nav.download': 'Download',
      'hero.badge': `Version ${cfg.version} Available • Windows 10/11 (64-bit) • 100% Free`,
      'hero.title': 'Modern macOS-Style Office Suite<br /><span class="grad-text">Built to Replace Word, PowerPoint & Excel</span>',
      'hero.sub':
        'Write documents, design slides, and crunch spreadsheets in one unified desktop suite. Supports .docx, .pptx, .xlsx, PDF, Windows system fonts, Microsoft Office font scales, and a single-file macOS installer.',
      'hero.dlTitle': 'Download for Windows',
      'hero.releases': 'All Releases & Guide',
      'hero.offline': '100% Offline Ready',
      'hero.noadmin': 'Per-User Setup (No UAC)',
      'hero.copy': 'Copy',
      'hero.copied': 'Copied ✓',
      'hero.localNotice':
        'Local preview mode — once deployed to GitHub Pages + GitHub Releases, the download button automatically links to your hosted .exe installer.',
      'suite.title': 'All 3 Core Office Apps in One Single Installer',
      'suite.sub': 'Crafted with macOS clarity and aligned to Microsoft Office file formats and typography standards.',
      'suite.docTag': 'Microsoft Word Replacement',
      'suite.docDesc':
        'Full word processor with Word-standard 11pt typography (8–72pt incl. 10.5pt), all Windows fonts, 10-source APA 7th Reference Manager, Night Paper mode, and .docx / PDF export.',
      'suite.presTag': 'PowerPoint & Canva Studio',
      'suite.presDesc':
        'Combine PowerPoint precision (10–96pt scale) with Canva-style creative speed. Includes templates, fullscreen presentation with laser & pen, and .pptx / 2× PNG export.',
      'suite.sheetTag': 'Microsoft Excel Replacement',
      'suite.sheetDesc':
        'Excel-grade spreadsheets (11pt, 24px rows) with a categorized 65+ guided formula wizard (fx), live autocomplete, fill handle, interactive charts, and .xlsx / CSV support.',
      'eco.title': 'Modular Expansion for Future Astra Ecosystem Apps',
      'eco.sub': 'Reserve upcoming Astra apps directly inside the macOS installer for seamless modular updates.',
      'eco.soon': 'Upcoming',
      'eco.mail': 'Unified offline-first desktop email and calendar client',
      'eco.note': 'Notion-style team knowledge base and markdown notes',
      'eco.pdf': 'Edit, merge, annotate, and e-sign PDF documents',
      'eco.cloud': 'End-to-end encrypted cross-device document sync',
      'inst.title': '3-Step Single-File Setup & Safe Clean Uninstall',
      'inst.sub': 'Choose your apps and folder, auto-create shortcuts, and uninstall cleanly without ever touching your documents.',
      'inst.s1Title': 'Download & Double-Click',
      'inst.s1Desc':
        'Run Astra-Office-Setup-2.0.0.exe (if Windows SmartScreen prompts for an indie app, click More info → Run anyway).',
      'inst.s2Title': 'Choose Apps & Destination',
      'inst.s2Desc':
        'Pick core Office modules and future Astra apps, select any install folder, and toggle Desktop/Start Menu shortcuts and file associations.',
      'inst.s3Title': 'Launch or Uninstall Anytime',
      'inst.s3Desc':
        'Start working right away. Uninstall cleanly from Windows Settings → Installed Apps or Start Menu while Documents\\Astra Office stays safe.',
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
      'footer.rel': 'GitHub Releases',
      'footer.req': 'Requirements',
    },
  };

  let lang = localStorage.getItem('astra_site_lang') || 'th';
  let theme = localStorage.getItem('astra_site_theme') || 'dark';

  function applyTheme(t) {
    theme = t;
    document.documentElement.setAttribute('data-theme', t);
    const ico = document.getElementById('theme-icon');
    if (ico) ico.textContent = t === 'dark' ? '☾' : '☀';
    localStorage.setItem('astra_site_theme', t);
  }

  function applyLang(l) {
    lang = l;
    document.documentElement.lang = l;
    document.title =
      l === 'en'
        ? 'Astra Office — Download Modern macOS-Style Office Suite for Windows'
        : 'Astra Office — ดาวน์โหลดชุดออฟฟิศสไตล์ macOS สำหรับ Windows';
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
  }

  // Detect GitHub repo automatically when served from https://<owner>.github.io/<repo>/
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

  async function initDownloadLinks() {
    const repo = detectGithubRepo();
    const primaryBtn = document.getElementById('primary-download-btn');
    const navBtn = document.getElementById('nav-download-btn');
    const relBtn = document.getElementById('releases-link');
    const footRel = document.getElementById('footer-releases');
    const metaEl = document.getElementById('download-meta');
    const noticeEl = document.getElementById('local-notice');
    const shaShort = document.getElementById('sha-short');

    if (shaShort && cfg.sha256) {
      shaShort.textContent = `${cfg.sha256.slice(0, 8)}…${cfg.sha256.slice(-7)}`;
    }

    if (!repo) {
      // Local preview fallback
      const localHref = `../release/${cfg.fileName}`;
      primaryBtn.href = localHref;
      primaryBtn.setAttribute('download', cfg.fileName);
      navBtn.href = '#download';
      if (noticeEl) noticeEl.hidden = false;
      return;
    }

    const fallbackUrl = `https://github.com/${repo}/releases/latest/download/${cfg.fileName}`;
    const releasesPage = `https://github.com/${repo}/releases`;
    primaryBtn.href = fallbackUrl;
    navBtn.href = fallbackUrl;
    relBtn.href = releasesPage;
    relBtn.target = '_blank';
    relBtn.rel = 'noopener noreferrer';
    footRel.href = releasesPage;
    footRel.target = '_blank';
    footRel.rel = 'noopener noreferrer';

    // Query live GitHub Releases API to auto-update version, .exe asset, size, and download count
    try {
      const res = await fetch(`https://api.github.com/repos/${repo}/releases/latest`, {
        headers: { Accept: 'application/vnd.github+json' },
      });
      if (!res.ok) return;
      const rel = await res.json();
      const exeAsset = (rel.assets || []).find((a) => /\.exe$/i.test(a.name));
      if (rel.tag_name) {
        const navVer = document.getElementById('nav-version');
        const footVer = document.getElementById('footer-version');
        if (navVer) navVer.textContent = rel.tag_name;
        if (footVer) footVer.textContent = rel.tag_name;
      }
      if (exeAsset) {
        primaryBtn.href = exeAsset.browser_download_url;
        navBtn.href = exeAsset.browser_download_url;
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
    } catch {
      // Fallback direct release download URL already bound
    }
  }

  // Interactive Showcase Tabs
  const TAB_META = {
    doc: { title: 'รายงานโครงการประจำปี.astradoc — AstraDoc', badge: 'Word Standard • 11pt' },
    present: { title: 'Pitch Deck 2026.astrapresent — AstraPresent', badge: 'PowerPoint + Canva' },
    sheet: { title: 'งบประมาณประจำปี.astrasheet — AstraSheet', badge: 'Excel Standard • 65+ fx' },
    installer: { title: 'Astra Office Installer v2.0.0', badge: 'Single-File macOS Setup' },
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
    try {
      await navigator.clipboard.writeText(cfg.sha256);
      if (status) {
        status.textContent = I18N[lang]['hero.copied'];
        setTimeout(() => {
          status.textContent = I18N[lang]['hero.copy'];
        }, 2000);
      }
    } catch {
      // fallback ignore
    }
  });

  applyTheme(theme);
  applyLang(lang);
  initDownloadLinks();
})();
