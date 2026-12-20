const projects = [
  {
    num: '01',
    slug: 'space-connex',
    headings: {"th":["ฐานข้อมูลและ API","ยืนยันตัวตน","CMS หลังบ้าน","ความเสถียร","การทดสอบ"],"en":["Data and API","Sign-in","CMS","Reliability","Testing"]},
    tag: { th: 'ฝึกงาน · โปรเจกต์ทีม', en: 'Internship · Team project' },
    period: 'Nov 2026',
    thumb: 'images/space-connex/dashboard.webp',
    thumbPortrait: false,
    role: { th: 'รับผิดชอบ Backend API และฐานข้อมูล PostgreSQL ร่วมงานกับทีม Frontend และ UX', en: 'Backend APIs and PostgreSQL database, working with frontend and UX teammates' },
    title: { th: 'SPACE CONNEX แพลตฟอร์ม B2B', en: 'SPACE CONNEX B2B Platform' },
    short: {
      th: 'เวลาหลายทีมดูแลลูกค้ารายเดียวกัน แต่ละทีมต้องรู้ว่าดีลอยู่ขั้นไหน SPACE CONNEX ให้ทีมติดตามตั้งแต่ลูกค้าติดต่อเข้ามาจนถึงการชำระเงิน โดยแต่ละคนเห็นข้อมูลตามสิทธิ์ของตัวเอง',
      en: 'When several teams handle the same customer, everyone needs to know where the deal stands. SPACE CONNEX tracks each deal from the first enquiry to payment and shows staff the information their role allows.'
    },
    stack: ['Next.js', 'TypeScript', 'Drizzle ORM', 'PostgreSQL 17', 'Docker', 'OAuth 2.0', 'RBAC'],
    links: [{label: 'Website', url: 'https://spaceconnex.io/'}],
    images: [
      { src: 'images/space-connex/dashboard.webp', wide: true, portrait: false,
        cap: { th: 'หน้าแรก SPACE CONNEX รองรับ 2 ภาษา พร้อมค้นหาข้ามภาษาและ Blind Profile ที่เชื่อมกับ Backend API จริง', en: 'SPACE CONNEX bilingual marketplace powered by cross-language search and Blind Profile APIs.' } },
      { src: 'images/space-connex/preview-1.webp', wide: true, portrait: false,
        cap: { th: 'โครงสร้างฐานข้อมูล PostgreSQL 17 (42 ตาราง, 20+ SQL Migrations) พร้อม scrypt hash, token session และ OAuth', en: 'PostgreSQL 17 schema (42 tables, 20+ SQL migrations) with scrypt hashing, token sessions, and OAuth.' } },
      { src: 'images/space-connex/preview-2.webp', wide: true, portrait: false,
        cap: { th: 'ระบบหลังบ้าน CRM Admin, CMS กฎอนุมัติสองคน และจัดการสิทธิ์เจ้าหน้าที่แบบแยกบทบาท (RBAC)', en: 'Role-based CRM Admin, two-person approval CMS, and staff account management.' } }
    ],
    built: {
      th: [
        'ออกแบบ API Contract, Database Schema และ SQL Migrations กว่า 20 ชุดบน PostgreSQL 17 ด้วย Drizzle ORM ครอบคลุม 9 ขั้น (Lead, Qualification, Opportunity, Match, Introduction, Pilot, Contract, Invoice, Payment และ CEO Dashboard)',
        'พัฒนา Auth เจ้าหน้าที่ (scrypt, HttpOnly session, RBAC แยกสิทธิ์ 6+ บทบาท, กัน CSRF) และ Auth ลูกค้า (OAuth 2.0 + PKCE กับ Google, LINE Login/OA, Facebook, WhatsApp OTP และ PDPA Export)',
        'สร้างระบบ CMS หลังบ้าน (กฎอนุมัติ 2 คนสำหรับ Terms/Privacy), ระบบอัปโหลดรูปตรวจ magic bytes แปลง WebP ลบ EXIF ด้วย sharp และการค้นหาข้ามภาษาไทย-อังกฤษ',
        'วางระบบ Idempotency-Key, Rate Limiting ใน PostgreSQL, Optimistic Locking (expectedVersion), CSP Security Headers และ GitHub Actions CI',
        'ทดสอบการทำงานร่วมกับ PostgreSQL 17 ผ่านครบ 503 กรณี และทดสอบสคริปต์ผ่าน 135 กรณี'
      ],
      en: [
        'Designed the REST API contract, schema, and 20+ SQL migrations on PostgreSQL 17 with Drizzle ORM across all 9 commercial stages plus CEO Dashboard.',
        'Built custom Staff Auth (scrypt, HttpOnly sessions, multi-role RBAC, CSRF checks) and Customer Auth (OAuth 2.0 + PKCE for Google, LINE, Facebook, WhatsApp OTP, and PDPA export).',
        'Built a CMS API with two-person approval for legal pages, a sharp WebP media pipeline stripping EXIF/GPS, and bilingual TH/EN search.',
        'Implemented Idempotency-Key, PostgreSQL rate limiting, optimistic locking, CSP security headers, and GitHub Actions CI.',
        'All 503 integration tests on PostgreSQL 17 and 135 script tests passed.'
      ]
    }
  },
  {
    num: '02',
    slug: 'smart-laundromat',
    headings: {"th":["เซ็นเซอร์","หลังบ้าน","แจ้งเตือน LINE","ฐานข้อมูล","หน้าเว็บ","ใช้กับเครื่องจริง"],"en":["Firmware","Backend","LINE alerts","Database","Web app","Testing on a washing machine"]},
    tag: { th: 'โปรเจกต์เดี่ยว · มหาวิทยาลัย', en: 'Individual university project' },
    period: 'May – Jun 2026',
    thumb: 'images/iot/cover.webp',
    thumbPortrait: false,
    role: { th: 'พัฒนาคนเดียวทั้งเว็บ ระบบหลังบ้าน และเฟิร์มแวร์ ESP32', en: 'Sole developer for the web app, backend and ESP32 firmware' },
    title: { th: 'ระบบตรวจจับเครื่องซักผ้าอัจฉริยะ', en: 'Smart Washing Machine IoT' },
    short: {
      th: 'อยู่หอแล้วต้องเดินลงไปดูเครื่องซักผ้าหลายรอบ ผมเลยทำเว็บให้เช็กจากห้องได้ว่าเครื่องไหนว่าง และเลือกรับแจ้งเตือนทาง LINE เมื่อซักเสร็จ',
      en: 'Checking the dorm washers meant repeated trips downstairs. I built a website where residents can see which machines are free and sign up for a LINE alert when a cycle ends.'
    },
    stack: ['Java', 'Spring Boot', 'MongoDB', 'BCrypt / RBAC', 'LINE Bot', 'ESP32', 'MPU6050'],
    links: [
      { label: 'Web Repo', url: 'https://github.com/flookzajaju/smart-laundromat' },
      { label: 'IoT Firmware Repo', url: 'https://github.com/flookzajaju/smart-laundromat-iot' }
    ],
    images: [
      { src: 'images/iot/cover.webp', wide: true, portrait: false,
        cap: { th: 'ภาพรวมระบบจัดการเครื่องซักผ้าอัจฉริยะ (ภาพจำลอง)', en: 'Smart Laundromat overview (mockup)' } },
      { src: 'images/iot/admin-chart.png', wide: true, portrait: false,
        cap: { th: 'หน้า Dashboard ฝั่งผู้ใช้แสดงสถานะครบ 4 แบบ อัปเดตทุก 5 วินาที พร้อมเวลาที่คาดว่าจะซักเสร็จและปุ่มจองคิวแจ้งเตือน LINE', en: 'Real-time user dashboard displaying 4 machine states with 5-second updates, ETA, and LINE queue alert button.' } },
      { src: 'images/iot/dashboard-2.png', wide: false, portrait: false,
        cap: { th: 'หน้า Admin แสดงกราฟแรงสั่นสะเทือนเรียลไทม์ (สลับได้ 2 โหมด: กราฟสมูท Raw ax และกราฟดั้งเดิม), รอบซักรายวัน 7 วัน และเวลาเฉลี่ยต่อรอบ', en: 'Admin analytics view with dual-mode vibration charts (Modern Waveform vs Classic Amplitude), 7-day cycle counts, and average duration.' } },
      { src: 'images/iot/hardware.jpg', wide: false, portrait: true,
        cap: { th: 'กล่องเซ็นเซอร์ ESP32 และ MPU6050 ติดตั้งภายนอกตัวเครื่องซักผ้าแบบไม่ดัดแปลงวงจรภายใน พร้อมระบบ Auto Calibration (Zeroing)', en: 'Non-invasive ESP32 and MPU6050 sensor enclosure mounted externally with automatic X/Y/Z offset calibration.' } },
      { src: 'images/iot/dashboard-1.png', wide: true, portrait: false,
        cap: { th: 'ข้อมูล Telemetry ที่ส่งจาก ESP32 (Amp, Max, RMS, ax และสถานะฝาเครื่อง เปิด/ปิด) เข้าสู่ Spring Boot Backend', en: 'Live telemetry stream from ESP32 sending Amp, Max, RMS, raw ax, and lid status to the Spring Boot backend.' } }
    ],
    built: {
      th: [
        'พัฒนา Firmware บน ESP32 + MPU6050 มีระบบ Auto Calibration (Zeroing) หาค่า Offset แกน X/Y/Z อัตโนมัติ เก็บ Sampling Buffer 20 จุดที่ความถี่ 20Hz คำนวณ Avg Amplitude, Max, RMS, Raw ax และสถานะฝาเครื่อง (เปิด/ปิด) ส่ง JSON ผ่าน HTTP POST',
        'สร้างระบบหลังบ้าน Java Spring Boot ออกแบบ State Machine เทียบค่า Threshold รองรับครบทั้ง IDLE, RUNNING, PAUSED (ถ่ายน้ำ/แช่ผ้า), DONE และ ERROR (ทำงานเกิน 60 นาที) พร้อมคำนวณเวลาซักจริง (Active Duration)',
        'เชื่อมต่อ LINE Bot / LINE Notify สำหรับกดจองคิวแจ้งเตือนผูกกับ LINE UID พร้อมระบบเช็กป้องกันการส่งซ้ำ แจ้งเตือนลูกค้าทันทีเมื่อซักเสร็จ และแจ้งเตือนแอดมินอัตโนมัติเมื่อเครื่องเกิด ERROR',
        'ออกแบบฐานข้อมูล MongoDB 3 Collections (Machine เก็บสถานะเรียลไทม์พร้อม lastUpdated เป็น Heartbeat เช็กบอร์ดค้าง, WashCycle เก็บสถิติ RMS/Max/Avg และ Array กราฟย้อนหลัง, User เข้ารหัสรหัสผ่าน BCrypt พร้อมสิทธิ์ RBAC)',
        'พัฒนา Web App ครบทั้งหน้า Login/Register, หน้า User อัปเดตทุก 5 วินาที และหน้า Admin ที่มีกราฟประวัติการสั่น 2 โหมด (กราฟสมูท Modern Waveform จาก Raw ax สำหรับวิเคราะห์มอเตอร์ และกราฟดั้งเดิม Classic Amplitude)',
        'ทดสอบเซ็นเซอร์กับเครื่องซักผ้าจริง เปรียบเทียบแรงสั่นตอนเครื่องหยุดกับตอนปั่น แล้วทดสอบการแจ้งเตือนผ่าน LINE'
      ],
      en: [
        'Built ESP32 + MPU6050 firmware with automatic X/Y/Z zeroing calibration, 20-point 20Hz sampling buffer computing Avg Amplitude, Max, RMS, raw ax, and lid open/close status streamed as JSON over HTTP POST.',
        'Built a Java Spring Boot backend with a threshold-based State Machine handling IDLE, RUNNING, PAUSED (draining/soaking), DONE, and ERROR (>60 min), calculating Active Duration accurately.',
        'Integrated LINE Bot / LINE Notify for UID-bound queue alerts with duplicate-send prevention, notifying users right when a cycle finishes and alerting admins on ERROR.',
        'Designed a 3-collection MongoDB schema: Machine (live state + lastUpdated heartbeat + persisted pause time), WashCycle (RMS/Max/Avg stats + historical vibration arrays), and User (BCrypt password hashing + ADMIN/USER RBAC).',
        'Built Login/Register, a 5-second live User Dashboard, and an Admin Dashboard featuring 7-day stats and dual-mode vibration charts (Modern Waveform using raw ax and Classic Amplitude).',
        'Tested on a washing machine, compared idle and spin readings, and checked LINE notifications.'
      ]
    }
  },
  {
    num: '03',
    slug: 'iconnex-thailand',
    headings: {
      th: [
        'ธีม WordPress และหน้าเว็บบนมือถือ',
        'ระบบลงข่าว สรุปประเด็น และบทวิเคราะห์',
        'การจัดลำดับข่าวบนหน้าแรก',
        'ระบบค้นหาและตัวกรองข่าวย้อนหลัง',
        'ระบบแนะนำข่าวที่เกี่ยวข้อง',
        'หน้า Opportunity และกำหนดปิดรับสมัคร',
        'SEO และข้อมูลสำหรับเครื่องมือค้นหา'
      ],
      en: [
        'Custom WordPress theme and mobile layouts',
        'Publishing summaries and business analysis',
        'Homepage story selection',
        'Archive search and filters',
        'Related story recommendations',
        'Opportunity listings and deadlines',
        'SEO and structured data'
      ]
    },
    tag: { th: 'ฝึกงาน · พัฒนาคนเดียว', en: 'Internship · Sole developer' },
    period: 'Oct – Nov 2026',
    thumb: 'images/iconnex/preview.webp',
    thumbPortrait: false,
    role: { th: 'พัฒนาเว็บไซต์และลงข่าว', en: 'Website development and news publishing' },
    title: { th: 'Iconnex Thailand เว็บข่าวธุรกิจ', en: 'Iconnex Thailand Business News' },
    short: {
      th: 'ผมทำเว็บข่าวธุรกิจให้คนที่มีเวลาน้อยจับประเด็นได้จากสรุปสั้น ๆ ก่อนอ่านข่าวเต็ม บางเรื่องมีบทวิเคราะห์ว่าข่าวนี้ส่งผลต่อธุรกิจอย่างไร และผู้ประกอบการควรจับตาอะไรต่อ',
      en: 'Readers short on time can start with a brief summary instead of reading the full article. Selected stories also explain why the news matters to businesses and what to watch next.'
    },
    stack: ['WordPress', 'PHP', 'ACF', 'WP_Query', 'Rank Math'],
    links: [{label: 'Website', url: 'https://iconnexthailand.com/'}],
    images: [
      { src: 'images/iconnex/preview.webp', wide: true, portrait: false,
        cap: { th: 'หน้าแรกของ Iconnex Thailand มีแถบข่าวด่วนและส่วนข่าวเด่น', en: 'The Iconnex Thailand homepage with its breaking news ticker and top stories.' } },
      { src: 'images/iconnex/screen-3.webp', wide: true, portrait: false,
        cap: { th: 'หน้าเครื่องมือ Iconnex Business AI Playbook', en: 'The Iconnex Business AI Playbook tool.' } },
      { src: 'images/iconnex/screen-1.webp', wide: false, portrait: false,
        cap: { th: 'หน้าบริการที่ปรึกษาด้านกลยุทธ์ของ Iconnex World', en: 'The Iconnex World strategy consulting page.' } },
      { src: 'images/iconnex/screen-2.webp', wide: false, portrait: false,
        cap: { th: 'หน้าแนะนำโครงการ SPACE CONNEX', en: 'The SPACE CONNEX project showcase.' } }
    ],
    built: {
      th: [
        'ผมพัฒนาธีม iconnex-theme ด้วย PHP แยกเทมเพลตหน้าแรก หน้าข่าว หน้าหมวดหมู่ และหน้าค้นหาออกจากกัน ทำส่วนที่ใช้ซ้ำอย่างการ์ดข่าวและแถบแบ่งหน้าไว้ใน template-parts ปรับเมนูและขนาดตัวอักษรสำหรับมือถือ แล้วใช้ wp_enqueue_style โหลดไฟล์ CSS เฉพาะหน้าที่ต้องใช้',
        'ผมใช้ Advanced Custom Fields (ACF) เพิ่มช่องกรอกสรุปข่าว เหตุผลที่ข่าวนี้สำคัญต่อธุรกิจ และสิ่งที่ผู้ประกอบการควรติดตามไว้ในหน้าลงข่าวของ WordPress จากนั้นให้ single.php แสดงสรุปเป็นข้อก่อนเนื้อหาเต็ม และวางบทวิเคราะห์กับแหล่งที่มาไว้ท้ายข่าว ส่วนไหนไม่ได้กรอกก็ไม่แสดงหัวข้อเปล่า',
        'ผมใช้ WP_Query แยกข่าวด่วน ข่าวนำ ข่าวล่าสุด และ Top Stories ออกจากกัน ข่าวล่าสุดแสดง 8 เรื่องตามเวลาเผยแพร่เสมอ ส่วน Top Stories เลือกข่าวที่ติดป้าย Trending ก่อน ถ้ายังไม่ครบ 4 เรื่อง ระบบจะใช้ post__not_in ตัดรหัสข่าวที่แสดงไปแล้วออกก่อนดึงข่าวมาเติม',
        'ผมเพิ่มการค้นหาจากชื่อบริษัท บุคคล อุตสาหกรรม และแท็ก Insight ผ่าน Custom Taxonomies เพื่อให้คนอ่านหาข่าวเจอแม้คำค้นไม่อยู่ในพาดหัว ใช้ pre_get_posts ปรับคำค้นหลักของ WordPress ให้กรองตามประเภทเนื้อหา หมวดข่าว และช่วงวันที่เผยแพร่ได้พร้อมกัน',
        'ท้ายบทความจะเลือกข่าวในหัวข้อเดียวกันก่อน ตามด้วยหมวดเดียวกัน แล้วจึงเติมข่าวล่าสุดให้ครบไม่เกิน 6 เรื่อง ระบบตัดข่าวที่กำลังอ่านและรายการซ้ำออก ผมใช้ Transients API ของ WordPress เก็บเฉพาะรหัสข่าวไว้ 10 นาที เพื่อลดการค้นซ้ำเมื่อมีคนเปิดบทความเดียวกัน',
        'ผมแยกประกาศ Opportunity ออกจากข่าวทั่วไปด้วย Custom Post Type ทำหน้ารวมและหน้ารายละเอียดประกาศ แล้วคำนวณจำนวนวันที่เหลือจากวันปิดรับสมัคร เมื่อถึงกำหนด ระบบจะเปลี่ยนจากจำนวนวันเป็น “ปิดรับวันนี้” และ “ปิดรับแล้ว” ตามลำดับ',
        'ผมตั้งค่าให้ธีมทำงานร่วมกับ Rank Math ในส่วนชื่อหน้าและข้อมูล Schema พร้อมกำหนด noindex ให้หน้ารวมแท็กหรือหัวข้อที่มีบทความน้อยกว่า 5 เรื่อง สำหรับบทความที่ฝังวิดีโอ YouTube ธีมจะสร้างข้อมูล VideoObject จากชื่อเรื่อง คำอธิบาย ภาพปก และลิงก์วิดีโอ'
      ],
      en: [
        'I built iconnex-theme in PHP with separate templates for the homepage, articles, category archives and search. I reused article cards and pagination through WordPress template parts, adapted navigation and typography for mobile and loaded page-specific CSS with wp_enqueue_style.',
        'I added Advanced Custom Fields (ACF) for summary points, business implications and developments to watch. The single.php template puts the summary above the story and the analysis and sources below it. Sections without content stay hidden.',
        'I used WP_Query to separate breaking news, lead stories, Latest News and Top Stories. Latest News always shows the eight newest posts. Top Stories prioritizes Trending posts, then uses post__not_in to exclude stories already on the page when filling the remaining slots out of four.',
        'I extended search to match company names, people, industries and Insight tags through custom taxonomies. The pre_get_posts hook lets readers combine content type, category and publication date filters even if the search term is missing from the headline.',
        'The recommendation query prioritizes shared topics, then categories, then recent posts. It excludes the current article and duplicates and returns up to six stories. I cached the selected IDs for ten minutes with the WordPress Transients API to avoid repeating the lookup on each visit.',
        'I registered Opportunity as a custom post type with separate listing and detail templates. The site calculates days remaining from the application deadline, then switches the label to “Closes today” and “Closed” as the deadline passes.',
        'I integrated the theme with Rank Math for page titles and structured data. Selected tag and topic archives with fewer than five articles receive a noindex directive. For embedded YouTube videos, the theme builds VideoObject data using the title, description, thumbnail and video link.'
      ]
    }
  },
  {
    num: '04',
    slug: 'fd-expo',
    headings: {"th":["เข้าผ่าน LINE","บัตร QR","วงล้อรางวัล","ข้อมูลและ PDPA"],"en":["LINE login","QR pass","Prize wheel","Data and PDPA"]},
    tag: { th: 'ฝึกงาน · พัฒนาคนเดียว', en: 'Internship · Sole developer' },
    period: 'Nov – Dec 2026',
    thumb: 'images/fd-expo/qr-system.png',
    thumbPortrait: false,
    role: { th: 'ผู้พัฒนาเพียงคนเดียว · ระบบลงทะเบียนผ่าน LINE บัตร QR และวงล้อสุ่มรางวัล', en: 'Sole developer for LINE registration, QR passes and the prize wheel' },
    title: { th: 'ระบบลงทะเบียนและวงล้อ FD EXPO 2026', en: 'FD EXPO 2026 Registration & Wheel' },
    short: {
      th: 'ที่บูธ FD EXPO ผู้ร่วมงานลงทะเบียนผ่าน LINE ครั้งเดียว แล้วหมุนวงล้อรับรางวัลได้เลยโดยไม่ต้องกรอกข้อมูลซ้ำ ทีมงานสแกนบัตร QR เพื่อบันทึกข้อมูลติดต่อ และตรวจในระบบได้ว่าใครรับรางวัลไปแล้ว',
      en: 'At FD EXPO, visitors registered once in LINE to get a digital contact card and spin the prize wheel. Booth staff could scan the QR code to save contact details and check who had already collected a prize.'
    },
    stack: ['LINE LIFF', 'Cloudflare Workers', 'Google Apps Script', 'Google Sheets', 'vCard QR', 'LINE OA Rich Menu'],
    links: [],
    images: [
      { src: 'images/fd-expo/registration.webp', wide: false, portrait: true,
        cap: { th: 'หน้าวงล้อสุ่มรางวัลบน LINE LIFF รองรับโหมดเล่นหน้างาน/ที่อื่น ล็อกสิทธิ์ 1 ครั้งต่อคน พร้อมป๊อปอัปยืนยันรับรางวัล 2 ชั้นหน้าบูธ', en: 'Mobile-first LINE LIFF prize wheel with onsite/remote mode locking, one-spin quota, and 2-step booth handover confirmation.' } },
      { src: 'images/fd-expo/qr-system.png', wide: false, portrait: false,
        cap: { th: 'LINE OA Rich Menu เชื่อมผู้ร่วมงานเข้าสู่หน้าลงทะเบียนหมุนรางวัลและบัตร QR นามบัตรดิจิทัล (vCard) ส่วนตัว', en: 'LINE OA Rich Menu routing attendees directly to LIFF registration, spin wheel, and personal vCard QR pass.' } },
      { src: 'images/fd-expo/booth-live.jpg', wide: true, portrait: false,
        cap: { th: 'การใช้งานจริงที่บูธงาน FD EXPO 2026 ไบเทค บางนา (3–6 ธ.ค. 2026) พร้อมดูแลระบบตลอด 4 วันเต็ม', en: 'Live production deployment at BITEC Bangna (Dec 3–6, 2026) supporting booth visitors across four days.' } }
    ],
    built: {
      th: [
        'พัฒนาเว็บแอปบน Cloudflare Workers เชื่อม LINE LIFF (OpenID Connect) และ LINE OA Rich Menu โดย Backend บน Google Apps Script ตรวจสอบ LINE ID Token ทุกคำสั่งที่เกี่ยวกับข้อมูล',
        'ออกแบบระบบลงทะเบียนกันซ้ำ (1 บัญชี LINE และ 1 เบอร์โทรต่อ 1 ทะเบียน) พร้อมสร้างบัตร QR รูปแบบนามบัตรดิจิทัล (vCard) บรรจุข้อมูลผู้สมัครให้ทีมส่องกล้องมือถือบันทึกผู้ติดต่อได้ทันทีแม้ไม่มีอินเทอร์เน็ต',
        'พัฒนาวงล้อสุ่มรางวัลคุมสิทธิ์ 1 ครั้งต่อคน สลับโหมดหน้างาน/ที่อื่นได้ก่อนหมุน แยกประเภทของรางวัล (Physical คุมสต็อกรายวัน/น้ำหนักโอกาสออก และ Prompt AI คัดลอกในแอปทันที) พร้อมระบบยืนยันการมอบรางวัล 2 ชั้นบนหน้าจอบันทึกลงแท็บ Redemptions กันรับซ้ำ',
        'วางระบบฐานข้อมูลหลายแท็บบน Google Sheets (Registrations, Spins, PrizeCatalog, Redemptions, Operations, Counters) พร้อมประกาศความเป็นส่วนตัว PDPA ครบถ้วน และดูแลเสถียรภาพหน้างานจริงตลอด 4 วัน'
      ],
      en: [
        'Built a Cloudflare Workers web app integrated with LINE LIFF (OpenID Connect) and LINE OA Rich Menu, verifying every data request via LINE ID Token on the Google Apps Script backend.',
        'Implemented duplicate-prevention registration (1 LINE account and 1 phone per entry) generating offline-readable vCard QR digital business cards so staff can scan and save contacts directly.',
        'Built a 1-spin-per-user prize wheel with pre-spin onsite/remote mode switching, weighted daily stock control for physical prizes, instant in-app AI Prompt delivery, and 2-step booth handover confirmation logged to Redemptions.',
        'Structured multi-tab Google Sheets storage (Registrations, Spins, PrizeCatalog, Redemptions, Operations, Counters) with full PDPA Privacy Notice and supported live operations across all 4 expo days.'
      ]
    }
  },
  {
    num: '05',
    slug: 'equipment',
    headings: {"th":["Mini App","ติดตามการคืน","ระบบแอดมิน"],"en":["Mini App","Return tracking","Admin system"]},
    tag: { th: 'ฝึกงาน · พัฒนาคนเดียว', en: 'Internship · Sole developer' },
    period: 'Nov 2026',
    thumb: 'images/equipment/cover.webp',
    thumbPortrait: false,
    role: { th: 'ผู้พัฒนาเพียงคนเดียว · เว็บยืมคืนอุปกรณ์สำหรับทีมงานและหน้าจัดการของผู้ดูแล', en: 'Sole developer for the equipment checkout app and admin panel' },
    title: { th: 'ระบบจองและเบิกใช้อุปกรณ์ภายใน', en: 'Equipment Borrowing Mini App' },
    short: {
      th: 'เวลาทีมถ่ายทำยืมกล้อง ไมค์ และไฟไปพร้อมกัน การเช็กว่าคืนครบหรือยังทำได้ยาก ผมเลยรวมอุปกรณ์แต่ละรอบไว้ในใบยืมเดียว ให้ทั้งคนยืมและผู้ดูแลตรวจสถานะได้จากมือถือ',
      en: 'When a crew takes out cameras, microphones and lights together, it can be hard to tell what is still out. A single checkout slip lets the crew and the equipment manager check returns on their phones.'
    },
    stack: ['Google Apps Script', 'HTML/CSS/JS', 'Mobile UI', 'Admin Panel'],
    links: [],
    images: [
      { src: 'images/equipment/cover.webp', wide: true, portrait: false,
        cap: { th: 'ภาพรวมระบบจองและเบิกใช้อุปกรณ์ (ภาพจำลอง)', en: 'Equipment booking system overview (mockup)' } },
      { src: 'images/equipment/mini-app.jpg', wide: false, portrait: true,
        cap: { th: 'หน้าเลือกยืมอุปกรณ์แบ่งหมวดหมู่ แสดงจำนวนว่างเรียลไทม์พร้อมปุ่มเพิ่มลดจำนวน', en: 'Categorized equipment catalog with live availability and quantity steppers.' } },
      { src: 'images/equipment/admin.jpg', wide: false, portrait: true,
        cap: { th: 'หน้ารายการยืมแสดงเลขใบยืม รายการอุปกรณ์ทั้งหมดที่เบิกใช้ และสถานะการคืนของ', en: 'Borrowing slip detail view listing checked-out studio equipment and return status.' } }
    ],
    built: {
      th: [
        'พัฒนา Mini App บนมือถือสำหรับเลือกยืมอุปกรณ์และบันทึกหมายเหตุการเบิกใช้',
        'แสดงเลขใบยืม รายการอุปกรณ์ และสถานะการคืนในหน้ารายการยืม',
        'พัฒนาระบบผู้ดูแลสำหรับจัดการบัญชีผู้ใช้ ตรวจสอบรายการยืม และรับแจ้งอุปกรณ์เสีย'
      ],
      en: [
        'Built a mobile-first borrowing Mini App on Google Apps Script.',
        'Displayed loan numbers, item lists and return status together.',
        'Developed an Admin panel for user accounts, borrowing slips, and damage reports.'
      ]
    }
  }
];

const polaroids = [
  {
    src: 'images/polaroids/iot-night.jpg',
    date: { th: 'มิ.ย. 2569', en: 'June 2026' },
    title: { th: 'จูนเซ็นเซอร์หน้าหอตอนดึก', en: 'Testing the washer at night' },
    note: {
      th: 'คืนนั้นผมยกโน้ตบุ๊กลงไปนั่งข้างเครื่องซักผ้าหน้าหอ ดูค่า Amp กับ RMS จาก ESP32 ตอนเครื่องปั่นเทียบกับตอนเครื่องหยุด',
      en: 'I took my laptop downstairs and watched the ESP32 readings beside the washer, comparing vibration during the spin cycle with the readings when it stopped.'
    },
    pos: { x: 4, y: 5, r: -6 }
  },
  {
    src: 'images/polaroids/bouquet.jpg',
    date: { th: '2569', en: '2026' },
    title: { th: 'วันว่าง', en: 'A day off' },
    note: {
      th: 'นอกเวลาเขียนโค้ด ผมชอบเสื้อบอลกับการออกไปหาอะไรอร่อย ๆ กินครับ',
      en: 'Off the clock, I’m into football shirts and finding good places to eat.'
    },
    pos: { x: 36, y: 4, r: 4 }
  },
  {
    src: 'images/polaroids/git-first-commit.jpg',
    title: { th: 'Commit แรกในห้องแล็บ', en: 'My first commit' },
    note: {
      th: 'วันแรกที่ลองใช้ Git ในห้องคอม ผมตั้งชื่อ commit ว่า “This is my first commit”',
      en: 'My first Git commit in the computer lab was called “This is my first commit”.'
    },
    pos: { x: 68, y: 6, r: -4 }
  },
  {
    src: 'images/polaroids/esp32-pcb.jpg',
    date: { th: 'มิ.ย. 2569', en: 'June 2026' },
    title: { th: 'บอร์ด ESP32', en: 'The ESP32 board' },
    note: {
      th: 'บอร์ดนี้ผมบัดกรีขาและต่อสายเอง ก่อนเอาไปลองส่งค่าจากเซ็นเซอร์เข้าเซิร์ฟเวอร์',
      en: 'I soldered the headers and wired the board before testing whether the server received the sensor readings.'
    },
    pos: { x: 5, y: 53, r: 5 }
  },
  {
    src: 'images/polaroids/fd-expo-shoot.jpg',
    date: { th: 'ธ.ค. 2569', en: 'December 2026' },
    title: { th: 'ถ่ายสัมภาษณ์ที่ไบเทค', en: 'Filming at BITEC' },
    note: {
      th: 'ช่วงที่ไม่ได้ดูแลระบบลงทะเบียนกับวงล้อ ผมไปช่วยทีมจัดไฟและถ่ายสัมภาษณ์ที่บูธ',
      en: 'Between shifts looking after registration and the prize wheel, I helped set up lights and film interviews at the booth.'
    },
    pos: { x: 37, y: 52, r: -3 }
  },
  {
    src: 'images/polaroids/fd-expo-crew.jpg',
    date: { th: 'ธ.ค. 2569', en: 'December 2026' },
    title: { th: 'ทีมบูธ Iconnex World', en: 'The Iconnex World team' },
    note: {
      th: 'เพื่อนร่วมทีมที่อยู่ด้วยกันตลอด 4 วันที่บูธ FD EXPO 2026 ไบเทค บางนา',
      en: 'The team I worked with for four days at the FD EXPO 2026 booth in Bangkok.'
    },
    pos: { x: 69, y: 53, r: 6 }
  }
];
