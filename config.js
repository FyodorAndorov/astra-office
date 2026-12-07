// Astra Office Download Portal & Update Feed Configuration
window.ASTRA_SITE_CONFIG = {
  // Optional: set "your-username/astra-office" if hosting on a custom domain
  githubRepo: 'FyodorAndorov/astra-office',
  version: '2.1.0',
  releaseTag: 'v2.1.0',
  fileName: 'Astra-Office-Setup-2.1.0.exe',
  fileSizeMB: '86.90 MB',
  sha256: 'DD7F9C0F011C614FAC7F50A107B235226590D533ACE69AB0AA68B136711D113A',
  releaseDate: '2026-12-07',
  minOS: 'Windows 10 / 11 (64-bit)',
  changelog: [
    {
      version: '2.1.0',
      date: '2026-12-07',
      isLatest: true,
      titleTh: 'เปิดไฟล์นำเสนอ .pptx/.ppsx และระบบอัปเดตทันทีในโปรแกรม',
      titleEn: 'Direct .pptx/.ppsx Import & Instant In-App Updater',
      items: [
        {
          type: 'new',
          th: 'รองรับการเปิดไฟล์นำเสนอ .pptx และ .ppsx โดยตรงใน AstraPresent (แปลงสไลด์ ข้อความ รูปภาพ ตาราง รูปร่าง พื้นหลัง และโน้ตผู้บรรยาย)',
          en: 'Direct .pptx and .ppsx presentation import in AstraPresent (slides, text, images, tables, shapes, backgrounds & speaker notes)',
        },
        {
          type: 'new',
          th: 'ระบบตรวจสอบอัปเดตและอัปเดตทันทีภายในโปรแกรม พร้อมแถบดาวน์โหลดเรียลไทม์และรองรับการอัปเดตจากไฟล์ในเครื่อง',
          en: 'Built-in Software Update checker with live download progress, 1-click instant update launch, and offline .exe update support',
        },
        {
          type: 'improve',
          th: 'เพิ่มระบบบันทึกการพัฒนา (Dev Changelog) และการแจ้งเตือนอัตโนมัติเมื่อมีเวอร์ชันใหม่บนเว็บไซต์',
          en: 'Added interactive Development Changelog and live update notification banner on the download portal',
        },
      ],
    },
    {
      version: '2.0.0',
      date: '2026-12-07',
      items: [
        {
          type: 'new',
          th: 'ตัวติดตั้งไฟล์เดียว (.exe) พร้อมหน้าต่างติดตั้งและถอนการติดตั้ง เลือกโฟลเดอร์ สร้างทางลัด และรองรับโปรแกรมในเครืออนาคต',
          en: 'Single-file (.exe) installer and clean uninstaller with custom path picker, shortcuts, and modular future ecosystem selection',
        },
        {
          type: 'improve',
          th: 'ปรับมาตรฐานขนาดตัวอักษรเริ่มต้น 11pt (8–72pt รวม 10.5pt) และความสูงแถวตาราง 24px ตามมาตรฐานเอกสารสากล',
          en: 'Standardized default 11pt typography (8–72pt incl. 10.5pt) and 24px spreadsheet rows across the suite',
        },
        {
          type: 'fix',
          th: 'แก้ไขระบบคัดลอกแพ็กเกจไฟล์ในขั้นตอนติดตั้งให้ทำงานครบทุกขั้นตอนอย่างเสถียร',
          en: 'Hardened packaged archive copy step in the single-file installer engine',
        },
      ],
      titleTh: 'ตัวติดตั้งไฟล์เดียวและมาตรฐานการจัดหน้าสากล',
      titleEn: 'Single-File Installer & Standardized Typography',
    },
    {
      version: '1.5.0',
      date: '2026-12-06',
      titleTh: 'ผู้ช่วยสูตร 65+ ฟังก์ชัน, บรรณานุกรม APA 7 และ Lobby โฉมใหม่',
      titleEn: '65+ Guided Formula Wizard, APA 7 Citations & Compact Lobby',
      items: [
        {
          type: 'new',
          th: 'ผู้ช่วยสร้างสูตรคำนวณ (fx) แยกหมวดหมู่กว่า 65 ฟังก์ชัน และระบบแนะนำสูตรอัตโนมัติใน AstraSheet',
          en: 'Categorized 65+ guided formula wizard (fx) and live autocomplete in AstraSheet',
        },
        {
          type: 'new',
          th: 'ระบบจัดการบรรณานุกรม APA 7th Edition ครบ 10 ประเภทแหล่งที่มาใน AstraDoc',
          en: 'Complete 10-source APA 7th Edition Reference & Bibliography Manager in AstraDoc',
        },
        {
          type: 'improve',
          th: 'ปรับโฉมหน้า Lobby ให้กระชับ แบ่งแท็บ ล่าสุด / ไฟล์ของฉัน พร้อมค้นหาและจัดการไฟล์ในเครื่อง',
          en: 'Streamlined compact Lobby with Recent / My Files tabs, search, rename, reveal, and trash actions',
        },
      ],
    },
    {
      version: '1.0.0',
      date: '2026-12-05',
      titleTh: 'เปิดตัวชุดโปรแกรม Astra Office',
      titleEn: 'Initial Launch of Astra Office Suite',
      items: [
        {
          type: 'new',
          th: 'เปิดตัว AstraDoc, AstraPresent และ AstraSheet ในชุดเดียว พร้อมโหมดกลางคืนและดึงฟอนต์ระบบอัตโนมัติ',
          en: 'Launched AstraDoc, AstraPresent, and AstraSheet with Night Mode and automatic system font loading',
        },
      ],
    },
  ],
};


