import type { LocalizedText } from "@/components/providers/LanguageProvider";

export type ProjectArea = "Web" | "Mobile" | "AI" | "Data";

export type PortfolioProject = {
  id: string;
  title: string;
  category: LocalizedText;
  areas: ProjectArea[];
  summary: LocalizedText;
  problem: LocalizedText;
  role: LocalizedText;
  solution: LocalizedText;
  proof: LocalizedText[];
  tech: string[];
  liveUrl?: string;
  githubRepo?: string;
  latestShipped?: { label: LocalizedText; date: string; url: string };
};

export const portfolioProjects: PortfolioProject[] = [
  {
    id: "isan-air-intelligence",
    title: "Isan Air Intelligence",
    category: { en: "Air quality forecasting", th: "พยากรณ์คุณภาพอากาศ" },
    areas: ["Web", "AI", "Data"],
    summary: {
      en: "Track PM2.5 across 20 provinces in Northeast Thailand and explore a seven-day forecast.",
      th: "ติดตามค่าฝุ่น PM2.5 ใน 20 จังหวัดภาคอีสาน พร้อมดูแนวโน้มล่วงหน้า 7 วัน",
    },
    problem: {
      en: "Readings and forecasts arrive at different times. A stale reading can easily look like a current one.",
      th: "ค่าตรวจวัดกับค่าพยากรณ์มาจากหลายแหล่งและอัปเดตคนละเวลา ผู้ใช้จึงอาจเข้าใจว่าข้อมูลเก่าคือค่าปัจจุบัน",
    },
    role: {
      en: "I designed the dashboard, built the Supabase data pipeline and set up model training and evaluation.",
      th: "ผมออกแบบแดชบอร์ด สร้างระบบรับข้อมูลด้วย Supabase และดูแลการฝึกและประเมินโมเดล",
    },
    solution: {
      en: "The dashboard separates observations from estimates and shows when each source last updated. After each day closes, it compares the saved predictions with reference readings.",
      th: "แยกค่าที่วัดจริงออกจากค่าประมาณ แสดงเวลาที่แต่ละแหล่งอัปเดต และนำคำพยากรณ์ที่บันทึกไว้มาเทียบกับค่าอ้างอิงหลังสิ้นวัน",
    },
    proof: [
      { en: "168 hours of forecasts by province", th: "พยากรณ์รายจังหวัดล่วงหน้า 168 ชั่วโมง" },
      { en: "Daily reports on forecast accuracy by source", th: "รายงานความแม่นยำรายวันแยกตามแหล่งข้อมูล" },
      { en: "Monthly retraining with a record of each dataset", th: "ฝึกโมเดลรายเดือนและเก็บประวัติชุดข้อมูลทุกครั้ง" },
    ],
    tech: ["Next.js", "React", "TypeScript", "Supabase", "PostgreSQL", "Recharts", "Leaflet", "Python"],
    liveUrl: "https://isanair.vercel.app/system",
    githubRepo: "KZnowhere/THAI-AIR-INTELLIGENCE-LITE",
    latestShipped: {
      label: { en: "Offline evaluation reports with charts for each province", th: "รายงานประเมินผลแบบออฟไลน์พร้อมกราฟแยกรายจังหวัด" },
      date: "2026-12-29",
      url: "https://github.com/KZnowhere/THAI-AIR-INTELLIGENCE-LITE/commit/fd52e743c8e949ef39011a5a3ea510c404323b43",
    },
  },
  {
    id: "nowtuneup",
    title: "NowTuneUp",
    category: { en: "Vehicle telemetry", th: "ติดตามข้อมูลรถยนต์" },
    areas: ["Mobile", "Web", "Data"],
    summary: {
      en: "An Android dashboard that reads vehicle data over Bluetooth or USB and keeps driving history on the device.",
      th: "แดชบอร์ด Android สำหรับดูข้อมูลรถผ่าน Bluetooth หรือ USB และบันทึกประวัติไว้บนเครื่อง",
    },
    problem: {
      en: "Drivers need reliable diagnostics without sending their history to a server or changing vehicle settings.",
      th: "ผู้ขับขี่ต้องการตรวจสอบข้อมูลรถได้โดยไม่ต้องส่งประวัติขึ้นเซิร์ฟเวอร์หรือเปลี่ยนการตั้งค่าของรถ",
    },
    role: {
      en: "I built the Android app, its OBD-II connection and storage layers, and the website for signed releases.",
      th: "ผมพัฒนาแอป Android ระบบเชื่อมต่อ OBD-II การเก็บข้อมูล และเว็บไซต์สำหรับดาวน์โหลดแอปที่ลงลายเซ็นแล้ว",
    },
    solution: {
      en: "The app only reads OBD-II data. Room and DataStore keep each vehicle’s profile and history local. The release site checks each build before offering it for download.",
      th: "แอปอ่านค่า OBD-II อย่างเดียว ใช้ Room และ DataStore เก็บโปรไฟล์และประวัติรถแต่ละคันในเครื่อง และตรวจสอบไฟล์แอปก่อนเปิดให้ดาวน์โหลด",
    },
    proof: [
      { en: "Android 8+ with Bluetooth Classic and USB", th: "รองรับ Android 8 ขึ้นไป ทั้ง Bluetooth Classic และ USB" },
      { en: "Live gauges, diagnostics and time slips", th: "เกจแสดงผลสด หน้าตรวจสอบรถ และบันทึกเวลา" },
      { en: "Signed APK with a SHA-256 checksum", th: "ไฟล์ APK ที่ลงลายเซ็นพร้อมค่า SHA-256" },
    ],
    tech: ["Kotlin", "Jetpack Compose", "Room", "DataStore", "OBD-II", "ELM327", "Next.js", "GitHub Actions"],
    liveUrl: "https://nowtuneup.vercel.app/",
    githubRepo: "KZnowhere/NowTuneUp-Smart-OBD-Vehicle-Monitor",
    latestShipped: {
      label: { en: "Verified APK downloads directly from the website", th: "ดาวน์โหลด APK ที่ผ่านการตรวจสอบจากเว็บไซต์โดยตรง" },
      date: "2026-12-14",
      url: "https://github.com/KZnowhere/NowTuneUp-Smart-OBD-Vehicle-Monitor/commit/6bf2a6be361418947478d632588fb31961e97d5e",
    },
  },
  {
    id: "nowerp",
    title: "NowERP",
    category: { en: "Business software", th: "ระบบบริหารธุรกิจ" },
    areas: ["Web", "Data"],
    summary: {
      en: "A bilingual workspace for teams that manage multiple companies, with separate permissions and billing for each.",
      th: "ระบบจัดการหลายบริษัทสำหรับทีมงาน รองรับภาษาไทยและอังกฤษ พร้อมแยกสิทธิ์และการชำระเงินของแต่ละบริษัท",
    },
    problem: {
      en: "One person may work for several companies. Switching between them must never expose another company’s data.",
      th: "คนคนเดียวอาจทำงานให้หลายบริษัท เมื่อสลับบริษัทจึงต้องเห็นเฉพาะข้อมูลที่ได้รับอนุญาต",
    },
    role: {
      en: "I designed the data model, onboarding and permissions, then integrated subscriptions and built both language versions.",
      th: "ผมออกแบบฐานข้อมูล ขั้นตอนเริ่มใช้ระบบ และการกำหนดสิทธิ์ พร้อมเชื่อมการชำระเงินและพัฒนาหน้าจอทั้งสองภาษา",
    },
    solution: {
      en: "Each business record belongs to a company. Database policies check membership and role for every request, and the public site stays separate from the signed-in workspace.",
      th: "ผูกข้อมูลแต่ละรายการกับบริษัท ตรวจสิทธิ์สมาชิกและบทบาทที่ฐานข้อมูลทุกครั้ง และแยกหน้าสาธารณะออกจากหน้าทำงานหลังเข้าสู่ระบบ",
    },
    proof: [
      { en: "Multiple companies per account", th: "บัญชีเดียวเข้าใช้งานได้หลายบริษัท" },
      { en: "Row-level access policies in Supabase", th: "กำหนดสิทธิ์เข้าถึงข้อมูลระดับแถวด้วย Supabase" },
      { en: "Stripe subscriptions", th: "จัดการค่าสมาชิกผ่าน Stripe" },
    ],
    tech: ["Next.js", "TypeScript", "Supabase", "PostgreSQL", "RLS", "Stripe", "next-intl", "TanStack Query"],
  },
  {
    id: "nowinfo",
    title: "NowInfo",
    category: { en: "World news reader", th: "ติดตามข่าวทั่วโลก" },
    areas: ["Web", "Data"],
    summary: {
      en: "Explore world news on a map, compare coverage and save stories in your browser without an account.",
      th: "สำรวจข่าวทั่วโลกบนแผนที่ เปรียบเทียบข่าวจากหลายสำนัก และบันทึกเรื่องที่สนใจในเบราว์เซอร์โดยไม่ต้องสมัครสมาชิก",
    },
    problem: {
      en: "A story can span dozens of headlines. Grouping them too loosely risks mixing separate events and losing the source.",
      th: "เหตุการณ์หนึ่งอาจมีหลายพาดหัว หากจัดกลุ่มกว้างเกินไปก็อาจรวมคนละเหตุการณ์เข้าด้วยกันจนตามที่มาได้ยาก",
    },
    role: {
      en: "I built the RSS reader, grouped related headlines and designed a Thai and English dashboard with a personal reading list.",
      th: "ผมสร้างระบบอ่าน RSS และจัดกลุ่มพาดหัวที่เกี่ยวข้อง ออกแบบแดชบอร์ดสองภาษา พร้อมรายการข่าวส่วนตัว",
    },
    solution: {
      en: "Each headline keeps its original publisher link. Feeds load independently, and the browser saves followed topics, reading history and bookmarks locally.",
      th: "เก็บลิงก์ต้นฉบับของทุกข่าว ดึงข้อมูลจากแต่ละสำนักแยกกัน และเก็บหัวข้อที่ติดตาม ประวัติ และข่าวที่บันทึกไว้ในเบราว์เซอร์",
    },
    proof: [
      { en: "Independent RSS feeds from Thai and international publishers", th: "อ่าน RSS แยกตามสำนักข่าวไทยและต่างประเทศ" },
      { en: "Map, topic filters and a 24-hour timeline", th: "แผนที่ ตัวกรองหัวข้อ และช่วงเวลาข่าวย้อนหลัง 24 ชั่วโมง" },
      { en: "Local reading lists with JSON backups", th: "สำรองรายการข่าวในเครื่องเป็นไฟล์ JSON" },
    ],
    tech: ["Next.js", "React", "TypeScript", "RSS", "fast-xml-parser", "LocalStorage", "Vercel"],
    liveUrl: "https://nowinfo.vercel.app/",
    githubRepo: "KZnowhere/nowinfo",
    latestShipped: {
      label: { en: "Expanded coverage from Thai publishers", th: "เพิ่มแหล่งข่าวจากสำนักข่าวไทย" },
      date: "2026-09-18",
      url: "https://github.com/KZnowhere/nowinfo/commit/3f3a16fa7a66ae9898a00da7feb2ba50a084659a",
    },
  },
  {
    id: "nowhere-stock",
    title: "Nowhere Inside Stock",
    category: { en: "Market analysis", th: "วิเคราะห์ตลาดหุ้น" },
    areas: ["Web", "Data"],
    summary: {
      en: "Research Thai and US stocks with interactive charts, side-by-side comparisons and local watchlists.",
      th: "ติดตามหุ้นไทยและสหรัฐฯ ด้วยกราฟแบบโต้ตอบ เปรียบเทียบหุ้น และเก็บรายการที่สนใจไว้ในเครื่อง",
    },
    problem: {
      en: "When markets trade on different days, comparing prices by row can give a misleading picture.",
      th: "ตลาดแต่ละประเทศมีวันเปิดทำการต่างกัน หากเทียบราคาตามลำดับแถวก็อาจจับคู่ข้อมูลผิดวัน",
    },
    role: {
      en: "I connected the market data, designed the charts and built the client-side state for research and portfolio tracking.",
      th: "ผมเชื่อมข้อมูลตลาด ออกแบบกราฟ และจัดการข้อมูลการค้นคว้ากับพอร์ตในฝั่งเบราว์เซอร์",
    },
    solution: {
      en: "The comparison view aligns trading dates across stocks and shows the sample size alongside each correlation. Watchlists stay on the device.",
      th: "ระบบจับคู่ข้อมูลตามวันซื้อขายจริง แสดงจำนวนตัวอย่างที่ใช้คำนวณสหสัมพันธ์ และบันทึกรายการหุ้นไว้ในเครื่อง",
    },
    proof: [
      { en: "Thai and US ticker search via Yahoo Finance", th: "ค้นหาหุ้นไทยและสหรัฐฯ ผ่าน Yahoo Finance" },
      { en: "Compare two to four stocks by trading date", th: "เปรียบเทียบหุ้น 2 ถึง 4 ตัวตามวันซื้อขาย" },
      { en: "Portfolio ledger with JSON import and export", th: "บันทึกธุรกรรมในพอร์ตพร้อมนำเข้าและส่งออก JSON" },
    ],
    tech: ["Next.js", "React", "TypeScript", "Yahoo Finance", "Recharts", "Zustand"],
    githubRepo: "KZnowhere/Nowhereinsidestock",
    latestShipped: {
      label: { en: "Bilingual market dashboard and stock research tools", th: "แดชบอร์ดตลาดหุ้นสองภาษาและเครื่องมือวิเคราะห์หุ้น" },
      date: "2026-12-30",
      url: "https://github.com/KZnowhere/Nowhereinsidestock/commit/017ddcaa377ff7ee1de82e8057c3dc06eb2b0125",
    },
  },
  {
    id: "fastfiles",
    title: "FastFiles",
    category: { en: "Browser file tools", th: "เครื่องมือจัดการไฟล์" },
    areas: ["Web"],
    summary: {
      en: "Organize PDFs, edit images and make QR codes directly in the browser without uploading personal files.",
      th: "จัดหน้า PDF แก้รูป และสร้าง QR Code ในเบราว์เซอร์โดยไม่ต้องอัปโหลดไฟล์ส่วนตัว",
    },
    problem: {
      en: "A small job like combining pages or adding a watermark often means sending private files to an unfamiliar service.",
      th: "งานเล็ก ๆ อย่างรวมหน้าเอกสารหรือใส่ลายน้ำมักต้องส่งไฟล์ส่วนตัวให้บริการภายนอก",
    },
    role: {
      en: "I built the editing tools, previews and file export workflow for mobile and desktop browsers.",
      th: "ผมพัฒนาเครื่องมือแก้ไข ระบบดูตัวอย่าง และขั้นตอนส่งออกไฟล์ทั้งบนมือถือและคอมพิวเตอร์",
    },
    solution: {
      en: "PDF libraries, Canvas and Web Workers process files on the device. Users can check the result before exporting one file or a batch.",
      th: "ใช้ไลบรารี PDF ร่วมกับ Canvas และ Web Workers ประมวลผลในเครื่อง ผู้ใช้ดูตัวอย่างก่อนส่งออกทีละไฟล์หรือหลายไฟล์ได้",
    },
    proof: [
      { en: "Merge, split and rearrange PDFs or convert Word files", th: "รวม แยก จัดหน้า PDF และแปลงไฟล์ Word" },
      { en: "Live image previews and batch watermarking", th: "ดูตัวอย่างภาพทันทีและใส่ลายน้ำหลายไฟล์พร้อมกัน" },
      { en: "Local QR generation and an installable web app", th: "สร้าง QR Code ในเครื่องและติดตั้งเว็บแอปได้" },
    ],
    tech: ["Next.js", "React", "TypeScript", "pdf-lib", "PDF.js", "Canvas", "Web Workers", "PWA"],
    liveUrl: "https://fastfiless.vercel.app/",
    githubRepo: "KZnowhere/FastFiles",
    latestShipped: {
      label: { en: "Searchable tool catalog in Thai and English", th: "ค้นหาเครื่องมือได้ทั้งภาษาไทยและอังกฤษ" },
      date: "2026-12-30",
      url: "https://github.com/KZnowhere/FastFiles/commit/e700359ddcd0d1b575569100fe4421b1f566aabb",
    },
  },
];
