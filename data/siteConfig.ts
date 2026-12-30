export const playgroundUrl = "https://nowidk.vercel.app/";

export const siteConfig = {
  brand: "NOWHEREDEV",
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "https://nowheredev.vercel.app",
  navLinks: [
    { label: { en: "Home", th: "หน้าแรก" }, href: "#home" },
    { label: { en: "Work", th: "ผลงาน" }, href: "#projects" },
    { label: { en: "About", th: "เกี่ยวกับผม" }, href: "#about" },
    { label: { en: "Playground", th: "Playground" }, href: playgroundUrl },
  ],
  hero: {
    description: {
      en: "I build web apps, mobile tools, and AI systems that make complex data easier to use.",
      th: "ผมพัฒนาเว็บ แอปมือถือ และระบบ AI ที่ช่วยให้ผู้คนเข้าใจและใช้ข้อมูลที่ซับซ้อนได้ง่ายขึ้น",
    },
  },
  about: {
    name: "NowhereDev",
    role: "Product Engineer · Full Stack · Data & AI",
    location: "Thailand",
    email: "",
    story: {
      en: "I learned to build systems in a busy kitchen. When a dozen orders land at once, the next step has to be obvious.",
      th: "ผมเริ่มเรียนรู้เรื่องการวางระบบจากงานในครัว เวลามีออร์เดอร์เข้ามาพร้อมกันสิบกว่าใบ ทุกคนต้องมองออกทันทีว่าควรทำอะไรต่อ",
    },
    approach: {
      en: "That lesson still shapes how I design software. I start with the person doing the work, then trace the data from storage to screen. For personal files and vehicle history, I keep processing on the device.",
      th: "วันนี้ผมยังใช้บทเรียนจากครัวในการออกแบบซอฟต์แวร์ ผมเริ่มจากดูวิธีทำงานของผู้ใช้ แล้วไล่เส้นทางข้อมูลตั้งแต่ฐานข้อมูลถึงหน้าจอ สำหรับไฟล์ส่วนตัวและประวัติรถ ผมเลือกประมวลผลบนเครื่องของผู้ใช้",
    },
  },
  contact: {
    headline: { en: "Let’s talk", th: "มาคุยกันครับ" },
    description: {
      en: "Have a project in mind? I’m open to full-stack, mobile and data projects. Send me a message on Instagram or Facebook.",
      th: "หากมีโปรเจกต์ที่อยากชวนผมทำ ทั้งเว็บไซต์ แอปมือถือ หรืองานด้านข้อมูล ทักมาคุยกันทาง Instagram หรือ Facebook ได้เลยครับ",
    },
  },
  resumeUrl: "",
  socials: {
    github: "https://github.com/KZnowhere",
    facebook: "https://www.facebook.com/supavich.sativattamakorn/",
    instagram: "https://www.instagram.com/ithque_/",
    youtube: "https://www.youtube.com/@Qtudio",
    tiktok: "https://www.tiktok.com/@qubestudi0",
    steam: "https://steamcommunity.com/id/KZzzzCN/",
  },
  capabilities: [
    {
      title: { en: "Product engineering", th: "พัฒนาเว็บและแอปมือถือ" },
      description: {
        en: "I build web and Android apps, from in-browser image editing in FastFiles to signed releases of NowTuneUp.",
        th: "ผมพัฒนาเว็บและแอป Android ตั้งแต่เครื่องมือแก้รูปในเบราว์เซอร์ของ FastFiles ไปจนถึงการลงลายเซ็นและเผยแพร่แอป NowTuneUp",
      },
      tools: ["Next.js", "React", "TypeScript", "Kotlin", "Supabase", "GitHub Actions"],
    },
    {
      title: { en: "Data and AI", th: "ข้อมูลและ AI" },
      description: {
        en: "For Isan Air, I bring readings from 20 provinces together, train forecast models and measure how the predictions hold up.",
        th: "ในโปรเจกต์ Isan Air ผมรวบรวมข้อมูลจาก 20 จังหวัด ฝึกโมเดลพยากรณ์ และนำผลมาประเมินเทียบกับค่าจริง",
      },
      tools: ["PostgreSQL", "Supabase", "Python", "Machine learning", "Realtime", "Data visualization"],
    },
    {
      title: { en: "Interface design", th: "ออกแบบหน้าจอ" },
      description: {
        en: "I design bilingual dashboards and interactive tools, including the map in NowInfo and live file previews in FastFiles.",
        th: "ผมออกแบบแดชบอร์ดสองภาษาและเครื่องมือแบบโต้ตอบ เช่น แผนที่ใน NowInfo และระบบดูตัวอย่างไฟล์ใน FastFiles",
      },
      tools: ["Tailwind CSS", "Design tokens", "Framer Motion", "Accessibility", "Responsive UI", "i18n"],
    },
  ],
  journey: [
    {
      period: "01",
      title: { en: "Culinary arts", th: "ศิลปะการประกอบอาหาร" },
      description: {
        en: "Kitchen service taught me how timing and clear handoffs keep a team moving.",
        th: "งานครัวสอนให้ผมจัดเวลาและส่งต่องานให้คนในทีมได้อย่างชัดเจน",
      },
    },
    {
      period: "02",
      title: { en: "Mathematics for Computer Science", th: "คณิตศาสตร์เพื่อวิทยาการคอมพิวเตอร์" },
      description: {
        en: "Mathematics gave me a way to model those processes and test my assumptions.",
        th: "คณิตศาสตร์ช่วยให้ผมจำลองกระบวนการเหล่านั้นและทดสอบสมมติฐานได้",
      },
    },
    {
      period: "03",
      title: { en: "Product engineering", th: "การพัฒนาผลิตภัณฑ์ดิจิทัล" },
      description: {
        en: "Today I connect data pipelines and models to web and Android interfaces.",
        th: "ปัจจุบันผมเชื่อมระบบข้อมูลและโมเดลเข้ากับเว็บไซต์และแอป Android",
      },
    },
  ],
};

export type SiteConfig = typeof siteConfig;
