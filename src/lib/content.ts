import campArchive from "../data/camps.json";
import { About } from "../data/data";
export type Camp = {
  id: string;
  title: string;
  description: string;
  image: string;
  stack: string;
  syllabus: string;
  audience: string;
  schedule: string;
  location: string;
  price: string;
  status: string;
  year?: number;
  capacity?: string;
  category?: string;
  sourceUrl?: string;
  formUrl?: string;
  notes?: string;
  instructors?: string;
  contacts?: string;
  isMock?: boolean;
};
export type Tutor = {
  id: string;
  name: string;
  role: string;
  description: string;
  image: string;
  expertise: string;
  availability: string;
  achievements: string;
};
export type Story = {
  id: string;
  slug?: string;
  name: string;
  category: string;
  institution: string;
  faculty: string;
  quote: string;
  image: string;
  url: string;
  details?: string;
  objectPosition?: string;
  projectStatus?: "prototype" | "live" | "project";
  projectKind?: "hardware";
  projectSections?: { title: string; paragraphs?: string[]; items?: string[] }[];
  keywords?: string[];
};
export type Stat = { id: string; label: string; value: string };
export function projectStatusLabel(story: Story) {
  return story.projectStatus === "prototype"
    ? "ต้นแบบ"
    : story.projectStatus === "live"
      ? "เปิดใช้งานจริง"
      : "โครงงาน";
}
const upcomingCamps: Camp[] = [];
export const camps: Camp[] = [...upcomingCamps, ...campArchive];
export const tutors: Tutor[] = About.flatMap((group) => group.people).map(
  (p, i) => {
    const isMookrob = String(p.name).includes("หมูกรอบ");
    const isChokdee = String(p.name).includes("โชคดี");
    const isGuide = String(p.name).includes("ไกด์");
    const isSayHi = String(p.name).includes("เซย์ไฮ");
    const isGigi = String(p.name).includes("จีจี้");
    return {
      id: `tutor-${i + 1}`,
      name: String(p.name),
      role: isMookrob
        ? "Managing Director · DevCommu"
        : isChokdee
          ? "Head of Tutors · DevCommu"
          : isGuide
            ? "ติวเตอร์ Web Dev, AI & Consult Project"
            : isSayHi
              ? "ติวเตอร์ สอวน. คอมพิวเตอร์ & Competitive Programming"
              : isGigi
                ? "ติวเตอร์ สอวน. คอมพิวเตอร์ & Competitive Programming"
                : String(p.role),
      description: String(p.description),
      image: String(p.img),
      expertise: isMookrob
        ? "Web dev, Datasci AI, การเขียนโปรแกรมพื้นฐาน (Python), Consult Project"
        : isChokdee
          ? "Web dev, Game dev, Consult Project, POSN101, การเขียนโปรแกรมพื้นฐาน (C/C++)"
          : isGuide
            ? "Web dev, Datasci AI, Consult Project, การเขียนโปรแกรมพื้นฐาน (Python)"
            : isSayHi
              ? "Competitive Programming, สอวน. คอมพิวเตอร์ (POSN), C/C++, การเขียนโปรแกรมพื้นฐาน"
              : isGigi
                ? "สอวน. คอมพิวเตอร์ (POSN), POSN101, C/C++, การเขียนโปรแกรมพื้นฐาน, Competitive Programming"
                : "Web dev, Consult Project และแนะแนวแผนการเรียน",
      availability:
        [
          "เสาร์ 09:00 ถึง 12:00",
          "อาทิตย์ 13:00 ถึง 16:00",
          "เสาร์ 13:00 ถึง 16:00",
          "อาทิตย์ 09:00 ถึง 12:00",
          "จันทร์ถึงศุกร์ 18:00 ถึง 20:00",
        ][i % 5],
      achievements: isGigi
        ? [
            "ผู้แทนศูนย์ สอวน. คอมพิวเตอร์ 2 ปีซ้อน (TOI 19 และ 20 ในปี 2565 และ 2566)",
            "เข้าร่วมค่าย สอวน. คอมพิวเตอร์ 3 ปีซ้อน ตั้งแต่ปี 2564 (ค่าย 2)",
            "มีประสบการณ์ติวนักเรียนเพื่อเตรียมสอบโอลิมปิกวิชาการคอมพิวเตอร์",
            "เชี่ยวชาญการแข่งขันสาย Competitive Programming และอัลกอริทึม",
          ].join("\n")
        : isSayHi
          ? [
              "ตัวแทนศูนย์ สอวน. มจพ. การแข่งขันโอลิมปิกคอมพิวเตอร์ระดับชาติ ครั้งที่ 19 (TOI 19th)",
              "Global Rank 35 จาก 8,000 ทีมทั่วโลก การแข่งขัน IEEEXtreme (19 Oct 2025)",
            ].join("\n")
          : isChokdee
            ? "เหรียญทองแดง คอมพิวเตอร์โอลิมปิกระดับชาติ (TOI)"
            : isMookrob
              ? "CEO บริษัท Startup 'Remetrix' ที่ Spin off จากจุฬาลงกรณ์มหาวิทยาลัย"
              : isGuide
                ? "เจ้าของ Software House เชี่ยวชาญงานพัฒนาเว็บและระบบ AI · Co Author งานวิจัย AI ระดับ Tier 1 (ACL, EMNLP) 3 งานวิจัย"
                : "",
    };
  },
);
export const stats: Stat[] = [
  { id: "bootcamps", label: "Bootcamp ที่จัดแล้ว", value: "50+" },
  { id: "camp-students", label: "นักเรียนในค่าย", value: "2,000+" },
  { id: "private-students", label: "นักเรียน Private Tutoring", value: "100+" },
  { id: "partners", label: "ร่วมมือกับสถานศึกษา", value: "10+" },
];
export const categories = [
  "การเขียนโปรแกรมพื้นฐาน (Python, C, C++)",
  "Datasci AI",
  "Web dev",
  "POSN101",
  "Consult Project และแนะแนวแผนการเรียน",
];
export function safeUrl(value: string) {
  return /^https:\/\//i.test(value) || /^\/(?!\/)/.test(value)
    ? value
    : undefined;
}

export const isMockContent = false;
export const stories: Story[] = [
  // --- มหาวิทยาลัย (University Admissions) ---
  {
    id: "story-uni-prom",
    name: "พร้อม",
    category: "university",
    institution: "จุฬาลงกรณ์มหาวิทยาลัย",
    faculty: "วิศวกรรมคอมพิวเตอร์และเทคโนโลยีดิจิทัล (CEDT Chula)",
    quote:
      "ผมยังจำได้อยู่เลย วันแรกที่เรียนกับพี่คอร์ส Computer Vision พี่เอารูปเกม XO มาแล้วถามว่าเราจะแยก X กับ O ยังไง ผมตอบว่า Object Detection พี่บอกมันเวอร์เกินไป ดูสีก็ดูได้แล้ว มันทำให้ผมชอบ Computer Vision ขึ้นมาเลย",
    image: "/images/students/prom.webp",
    url: "",
  },
  {
    id: "story-uni-zan",
    name: "แซน",
    category: "university",
    institution: "ติด 4 มหาวิทยาลัยชั้นนำ (มจธ. / สจล. / มธ. / มก.)",
    faculty: "AISE มจธ. ราชบุรี · IoT สจล. · Software มธ. · เซมิคอนดักเตอร์ KU",
    quote:
      "ขอบคุณมากๆ สำหรับการดูแลแซนตลอด 3 ปี การก่อร่างสร้าง Port มาด้วยกัน น้องอาจจะเบื่อในบางวัน งอแงในบางครั้ง แต่พี่หมูกรอบก็น่ารักกับน้องมาก",
    image: "/images/students/sannn.webp",
    url: "",
  },
  {
    id: "story-uni-pogas",
    name: "โปกัส",
    category: "university",
    institution: "จุฬาลงกรณ์มหาวิทยาลัย",
    faculty: "วิศวกรรมคอมพิวเตอร์และเทคโนโลยีดิจิทัล (CEDT Chula)",
    quote:
      "พี่ ๆ ช่วยติวและให้คำปรึกษาทั้งการแข่งขันและการทำโปรเจกต์อย่างเข้มข้น จนคว้ารางวัลระดับประเทศและสอบติด CEDT จุฬาฯ ได้สำเร็จ",
    image: "/images/students/pogas.webp",
    url: "",
  },
  {
    id: "story-uni-chen",
    name: "เชน",
    category: "university",
    institution: "จุฬาลงกรณ์มหาวิทยาลัย",
    faculty: "วิศวกรรมคอมพิวเตอร์และเทคโนโลยีดิจิทัล (CEDT Chula)",
    quote:
      "ได้ฝึกทักษะการทำงานเป็นทีมและพัฒนานวัตกรรมจริง จนได้รางวัลรองชนะเลิศอันดับ 3 Siriraj Hackathon และสอบติด CEDT จุฬาฯ",
    image: "/images/students/shane.webp",
    url: "",
    objectPosition: "center top",
  },
  {
    id: "story-uni-tim",
    name: "ทีม",
    category: "university",
    institution: "จุฬาลงกรณ์มหาวิทยาลัย",
    faculty: "วิศวกรรมคอมพิวเตอร์และเทคโนโลยีดิจิทัล (CEDT Chula)",
    quote:
      "ปูพื้นฐาน Algorithm และแก้โจทย์อย่างเป็นขั้นตอน จนผ่านเข้าค่าย 2 สอวน.คอม และสอบติด CEDT จุฬาฯ",
    image: "/images/students/tim.webp",
    url: "",
  },
  {
    id: "story-uni-khaopan",
    name: "ข้าวปั้น",
    category: "university",
    institution: "The University of Hong Kong (HKU)",
    faculty: "Faculty of Engineering · Computer Engineering",
    quote:
      "ต่อยอดทักษะสู่เวทีสากล ปูพื้นฐานโค้ดและพัฒนาโปรเจกต์ที่แข็งแกร่งสำหรับยื่นมหาวิทยาลัยระดับโลก",
    image: "/images/students/khaopan.webp",
    url: "",
  },
  {
    id: "story-uni-oat",
    name: "โอ๊ต",
    category: "university",
    institution: "สถาบันเทคโนโลยีพระจอมเกล้าเจ้าคุณทหารลาดกระบัง",
    faculty: "วิศวกรรมคอมพิวเตอร์และความปลอดภัยไซเบอร์ (KMITL)",
    quote:
      "เจาะลึกทั้งพื้นฐานคอมพิวเตอร์และด้าน Cybersecurity ช่วยให้มั่นใจทั้งการทำผลงานและการสัมภาษณ์",
    image: "/images/students/oat.webp",
    url: "",
  },
  {
    id: "story-uni-ken",
    name: "เคน",
    category: "university",
    institution: "สถาบันเทคโนโลยีพระจอมเกล้าเจ้าคุณทหารลาดกระบัง",
    faculty: "คณะเทคโนโลยีสารสนเทศ (IT ลาดกระบัง) · สอวน.คอม ค่าย 2",
    quote:
      "ฝึกการคิดเชิงตรรกะและอัลกอริทึมอย่างเป็นระบบ ผ่านเข้าค่าย 2 สอวน.คอม และสอบติด IT ลาดกระบัง",
    image: "/images/students/ken.webp",
    url: "",
  },
  {
    id: "story-uni-us",
    name: "อัส",
    category: "university",
    institution: "สถาบันเทคโนโลยีพระจอมเกล้าเจ้าคุณทหารลาดกระบัง",
    faculty: "ศึกษาต่อ สจล. (ลาดกระบัง) · เหรียญทองแดง Super AI Engineer Season 5",
    quote:
      "เรียนรู้ด้าน AI อย่างจริงจังจนคว้ารางวัล Super AI Engineer Season 5 และนำองค์ความรู้ไปต่อยอดในระดับมหาวิทยาลัย",
    image: "/images/students/us.webp",
    url: "",
    objectPosition: "center top",
  },

  {
    id: "story-uni-jewelry",
    name: "จิว",
    category: "university",
    institution: "ผ่านคัดเลือก 5 โครงการ (มจธ. / มก. / ม.ศิลปากร)",
    faculty:
      "วิศวกรรมคอมพิวเตอร์ (นานาชาติ) มจธ. · IT SIT มจธ. · วิศวกรรมซอฟต์แวร์และความรู้ (นานาชาติ) มก. บางเขน · วิศวกรรมคอมพิวเตอร์ มก. ศรีราชา (สละสิทธิ์สัมภาษณ์) · วิศวกรรมอิเล็กทรอนิกส์และระบบคอมพิวเตอร์ ม.ศิลปากร (สละสิทธิ์สัมภาษณ์)",
    quote: "",
    image: "/images/students/njew.webp",
    url: "",
  },

  // --- สนามแข่งขัน & รางวัล (Awards & Competitions) ---
  {
    id: "story-award-pogas",
    name: "โปกัส",
    category: "award",
    institution: "Siriraj Hackathon & Super AI Engineer",
    faculty: "รองชนะเลิศอันดับ 3 Siriraj Hackathon · เหรียญทอง Super AI Engineer Season 5",
    quote:
      "ฝึกทักษะการแก้ปัญหาในสถานการณ์จริง การคิดนวัตกรรมสุขภาพ และพัฒนาโมเดล AI จนคว้ารางวัลทั้งสองเวทีระดับประเทศ",
    image: "/images/students/pogas.webp",
    url: "",
  },
  {
    id: "story-award-chen",
    name: "เชน",
    category: "award",
    institution: "Siriraj Hackathon 2024",
    faculty: "รองชนะเลิศอันดับ 3 Siriraj Hackathon",
    quote:
      "การทำงานเป็นทีมและพัฒนานวัตกรรมที่ตอบโจทย์การแพทย์จริงจนคว้ารางวัลรองชนะเลิศอันดับ 3 ในเวทีระดับชาติ",
    image: "/images/students/shane.webp",
    url: "",
    objectPosition: "center top",
  },
  {
    id: "story-award-jewelry",
    name: "จิวเวอรี่",
    category: "award",
    institution: "Change Innovation Award & Young Innovator",
    faculty: "1st Place Change Innovation Award 2026 · เหรียญทอง Young Innovator Hackathon 2025",
    quote:
      "เปลี่ยนไอเดียให้กลายเป็นโซลูชันที่จับต้องได้ คว้าอันดับ 1 Change Innovation และเหรียทอง Hackathon",
    image: "/images/students/njew.webp",
    url: "",
  },
  {
    id: "story-award-win",
    name: "วิน",
    category: "award",
    institution: "CEDT Summit · AI Builders · NSC ระดับภาค",
    faculty: "สอวน.คอม ค่าย 2 · ขวัญใจกรรมการ AI Builders · รางวัลชมเชย CEDT Innovation Summit",
    quote:
      "ลุยทั้งสายแข่งอัลกอริทึม สอวน.คอม และสายทำโปรเจกต์ AI จนผ่านคัดเลือกระดับภาค NSC และได้รางวัลจากเวทีชั้นนำ",
    image: "/images/students/win2.webp",
    url: "",
    objectPosition: "center 22%",
  },
  {
    id: "story-award-tim",
    name: "ทีม",
    category: "award",
    institution: "สอวน. คอมพิวเตอร์",
    faculty: "ผ่านการคัดเลือกเข้าค่าย 2 สอวน. คอมพิวเตอร์",
    quote:
      "ฝึกฝนทักษะการเขียนโปรแกรมและการแก้โจทย์ Data Structure & Algorithm จนผ่านเข้าสู่ค่าย 2 สอวน.คอม",
    image: "/images/students/tim.webp",
    url: "",
  },
  {
    id: "story-award-zan",
    name: "แซน",
    category: "award",
    institution: "Data Science Project Contest 2025",
    faculty: "เหรียญทองแดง Data Science Project Contest 2025",
    quote:
      "ออกแบบและพัฒนาโครงงานวิทยาศาสตร์ข้อมูลอย่างเป็นระบบ จนได้รับเหรียญรางวัลในการประกวดแข่งขันระดับประเทศ",
    image: "/images/students/sannn.webp",
    url: "",
  },

  // --- โปรเจกต์ของผู้เรียน (Featured Student Projects) ---
  {
    id: "story-proj-fahsai",
    slug: "fahsai",
    name: "FAHSAI-AI · ระบบตรวจจับและป้องกันมิจฉาชีพทางโทรศัพท์",
    category: "project",
    institution: "น้องแซน",
    faculty: "ฮาร์ดแวร์ AI · วิเคราะห์บทสนทนา · แจ้งเตือนสายต้องสงสัย",
    projectStatus: "project",
    projectKind: "hardware",
    quote:
      "โครงงานอุปกรณ์ติดเคสมือถือเพื่อช่วยผู้สูงอายุสังเกตสายมิจฉาชีพ ออกแบบให้วิเคราะห์บทสนทนาในเครื่องและแจ้งเตือนผ่านไฟ LED พร้อมบริการเสริมแจ้งญาติทาง LINE",
    image: "/images/projects/fahsai-cover.webp",
    url: "",
    projectSections: [
      {
        title: "แนวคิดและที่มา",
        paragraphs: [
          "FAHSAI-AI เป็นโครงงานของน้องแซนที่นำเสนอแนวทางช่วยป้องกันการหลอกลวงทางโทรศัพท์ โดยมุ่งดูแลผู้สูงอายุที่อาจไม่คุ้นเคยกับเทคโนโลยีและกลวิธีของมิจฉาชีพ",
          "โครงงานเลือกใช้อุปกรณ์ฮาร์ดแวร์ติดกับเคสมือถือ เพื่อเป็นอีกแนวทางในการวิเคราะห์บทสนทนาขณะรับสาย ออกแบบให้มีขนาดกะทัดรัด แบตเตอรี่ในตัว และไฟ LED แจ้งเตือน",
        ],
      },
      {
        title: "ฟังก์ชันหลัก",
        items: [
          "ตรวจสอบหมายเลขโทรศัพท์: เปรียบเทียบเบอร์สายเข้ากับฐานข้อมูลหมายเลขมิจฉาชีพ",
          "วิเคราะห์บทสนทนา: ออกแบบให้ขอความยินยอมจากคู่สนทนาทั้งสองฝ่ายก่อนเริ่มวิเคราะห์ และหยุดทำงานหากไม่ได้รับความยินยอม",
          "แจ้งเตือนความเสี่ยง: ส่งสัญญาณผ่านอุปกรณ์และไฟ LED เมื่อพบความน่าสงสัย พร้อมแนวทางบริการเสริมแจ้งญาติผ่าน LINE Chatbot",
          "ประมวลผลในเครื่อง: ออกแบบให้ไม่ส่งเสียงสนทนาไปยังเซิร์ฟเวอร์ และลบข้อมูลหลังประมวลผล",
        ],
      },
      {
        title: "เทคโนโลยีที่ใช้",
        paragraphs: [
          "ใช้ Thonburian Whisper Small สำหรับแปลงเสียงเป็นข้อความ และ MobileBERT สำหรับจำแนกข้อความ พร้อมเปรียบเทียบกับวิธี TF-IDF ร่วมกับ Logistic Regression และวางแนวทางปรับโมเดลให้เหมาะกับการประมวลผลบนฮาร์ดแวร์",
          "การเตรียมข้อมูลเริ่มจากข้อความเกี่ยวกับมิจฉาชีพภาษาอังกฤษจาก Kaggle จำนวน 900 ข้อความ แล้วแปลเป็นภาษาไทยและใช้ LLM ปรับบทสนทนาให้เข้ากับบริบทไทยมากขึ้น",
        ],
      },
      {
        title: "การพัฒนาและการนำไปใช้",
        paragraphs: [
          "เอกสารรายงานความแม่นยำรวม (Accuracy) ของ MobileBERT ที่ 91% จากชุดทดสอบ 691 ตัวอย่าง โดยมี Precision สำหรับกลุ่มมิจฉาชีพ 0.62 และ Recall 0.51 ส่วนโมเดล TF-IDF ร่วมกับ Logistic Regression มีความแม่นยำรวม 89%",
          "แนวทางการทำงานที่นำเสนอคือวิเคราะห์เป็นช่วงทุก 10 วินาทีขณะสนทนา โดยผลประเมินการจำแนกข้อความเป็นส่วนหนึ่งของการพัฒนาโมเดลสำหรับนำไปใช้กับอุปกรณ์",
          "โครงงานเสนอโมเดลธุรกิจเป็นอุปกรณ์ฮาร์ดแวร์ร่วมกับบริการเสริม LINE Chatbot สำหรับแจ้งเตือนลูกหลาน และเสนอแนวทางร่วมมือกับหน่วยงานดูแลผู้สูงอายุ ธนาคาร และบริษัทประกัน",
        ],
      },
    ],
    keywords: ["AI", "ตรวจจับมิจฉาชีพ", "ผู้สูงอายุ", "MobileBERT", "Speech-to-Text", "On-device Processing", "Hardware"],
  },
  {
    id: "story-proj-histalk",
    slug: "histalk",
    name: "HisTalk · ประวัติศาสตร์พูดได้",
    category: "project",
    institution: "น้องจิวและทีม · โรงเรียนสวนกุหลาบวิทยาลัย ธนบุรี",
    faculty: "โครงงาน NSC · สื่อส่งเสริมทักษะการเรียนรู้ · ต้นแบบ",
    projectStatus: "prototype",
    quote:
      "ต้นแบบแพลตฟอร์มเรียนรู้ประวัติศาสตร์ไทยเชิงรุก เชื่อมแผนที่และเส้นเวลาเข้ากับการสนทนากับตัวละคร AI ผ่านข้อความและเสียง พร้อมระบบสะสมโบราณวัตถุและแบบทดสอบ",
    image: "/images/projects/histalk-cover.webp",
    url: "",
    projectSections: [
      {
        "title": "แนวคิดและที่มา",
        "paragraphs": [
          "HisTalk หรือ “ประวัติศาสตร์พูดได้” เป็นโครงงานของน้องจิวและทีมจากโรงเรียนสวนกุหลาบวิทยาลัย ธนบุรี ที่นำเสนอในการแข่งขันพัฒนาโปรแกรมคอมพิวเตอร์แห่งประเทศไทย หมวดโปรแกรมเพื่อส่งเสริมทักษะการเรียนรู้ รหัสโครงการ 28P22C00687 โดยน้องจิวรับหน้าที่หัวหน้าทีม",
          "โครงงานเริ่มจากปัญหาการเรียนประวัติศาสตร์ที่เน้นการท่องจำ และความยากในการเชื่อมโยงปี พ.ศ. เข้ากับสถานที่และบริบทของเหตุการณ์ จึงออกแบบการเรียนรู้ภายใต้แนวคิด “ประวัติศาสตร์ที่ไร้รอยต่อ” ให้ผู้เรียนสำรวจ ตั้งคำถาม และมีปฏิสัมพันธ์กับเรื่องราวในอดีต"
        ]
      },
      {
        "title": "ฟังก์ชันหลัก",
        "items": [
          "แผนที่และเส้นเวลา: เลือกช่วงเวลาตั้งแต่สุโขทัย อยุธยา ธนบุรี รัตนโกสินทร์ จนถึงปัจจุบัน เพื่อดูขอบเขตดินแดน เหตุการณ์ และบุคคลที่เกี่ยวข้อง",
          "สนทนากับตัวละคร AI: ออกแบบให้พูดคุยผ่านข้อความและเสียง โดยใช้ RAG ดึงข้อมูลประวัติศาสตร์ตามบริบทของยุคสมัยมาประกอบคำตอบ",
          "สะสมเหรียญและโบราณวัตถุ: นำเหรียญจากการเรียนรู้ไปแลกโบราณวัตถุจำลองและจัดแสดงในตู้โชว์ส่วนตัว",
          "แบบทดสอบและประกาศนียบัตร: ทบทวนความรู้ผ่านคำถามแต่ละยุค พร้อมระบบสร้างประกาศนียบัตรดิจิทัล"
        ]
      },
      {
        "title": "เทคโนโลยีที่ใช้",
        "paragraphs": [
          "ตามแผนการพัฒนาในข้อเสนอโครงการ ใช้ Next.js, TypeScript, Tailwind CSS และ Framer Motion สำหรับเว็บ, GeoJSON สำหรับแผนที่, AI ร่วมกับ RAG และฐานข้อมูลเวกเตอร์สำหรับบทสนทนา, ระบบ Speech-to-Text / Text-to-Speech สำหรับเสียง และ Firebase สำหรับจัดเก็บข้อมูลผู้ใช้และของสะสม"
        ]
      },
      {
        "title": "การพัฒนาและการนำไปใช้",
        "paragraphs": [
          "สถานะโครงงาน: อยู่ในระยะต้นแบบตามข้อเสนอโครงการ โดยตั้งเป้าให้ผู้เรียนเข้าใจความสัมพันธ์ระหว่างเวลา พื้นที่ และเหตุการณ์ผ่านการลงมือสำรวจ ภาพประกอบเป็นหน้าจอต้นแบบของแพลตฟอร์ม"
        ]
      }
    ],
    keywords: ["ประวัติศาสตร์ไทย", "Active Learning", "Interactive Map", "Timeline", "AI Role-Play", "RAG", "Gamification"],
  },
  {
    id: "story-proj-sabaijai",
    slug: "sabaijai",
    name: "Sabaijai · พื้นที่ปลอดภัย ให้ใจได้พัก",
    category: "project",
    projectStatus: "live",
    institution: "น้องจิว · โรงเรียนสวนกุหลาบวิทยาลัย ธนบุรี",
    faculty: "Next.js · React · Gemini AI · ใช้งานจริงในโรงเรียน",
    quote:
      "มีผู้ใช้จริงใน Phase แรกกว่าหลายร้อยคน และได้รับคัดเลือกนำไปพัฒนาต่อเป็นระบบดูแลนักเรียนจริง 'Sabaijai X SKT Students' ภายในโรงเรียน",
    image: "/images/projects/sabaijai-cover.webp",
    url: "https://sabaijai-mentaleddy.vercel.app/",
    projectSections: [
      {
        "title": "แนวคิดและที่มา",
        "paragraphs": [
          "จากปัญหาด้านสุขภาพจิตที่เพิ่มขึ้นอย่างเห็นได้ชัด ทั้งจากแรงกดดันและความเครียดต่าง ๆ ในสังคม ทำให้หลายคนต้องการพื้นที่สำหรับระบายความรู้สึกและมีใครสักคนรับฟัง แต่เมื่อเลือกที่จะโพสต์หรือระบายความรู้สึกกับใคร ก็ยังไม่สามารถหลีกเลี่ยงความกังวลเรื่องการถูกตัดสินได้ หนูและทีมจึงพัฒนาเว็บไซต์ “Sabaijai” เพื่อสร้างพื้นที่ปลอดภัยที่ผู้ใช้สามารถแสดงความรู้สึกได้อย่างสบายใจโดยไม่จำเป็นต้องเปิดเผยตัวตน"
        ]
      },
      {
        "title": "ฟังก์ชันหลัก",
        "items": [
          "ระบายความรู้สึกและ Mood Diary: โพสต์โดยไม่ระบุตัวตน เลือกสีแทนความรู้สึก และย้อนดูแนวโน้มอารมณ์ในแต่ละวัน",
          "AI Buddy: รับฟัง วิเคราะห์อารมณ์ และโต้ตอบหลังผู้ใช้พิมพ์ข้อความ",
          "เครื่องมือดูแลใจ: แชร์เพลง ฝึก Grounding และการหายใจ พร้อมแบบประเมินสุขภาพจิตเบื้องต้น",
          "ระบบสำหรับโรงเรียน: เพิ่มฟังก์ชันให้ครูแนะแนวติดตามภาพรวมความรู้สึกของนักเรียน"
        ]
      },
      {
        "title": "เทคโนโลยีที่ใช้",
        "paragraphs": [
          "React, TypeScript และ Next.js สำหรับพัฒนาเว็บ พร้อม Firebase สำหรับยืนยันตัวตนและจัดเก็บข้อมูล และ Gemini API สำหรับฟังก์ชัน AI"
        ]
      },
      {
        "title": "การพัฒนาและการนำไปใช้",
        "paragraphs": [
          "หนูได้รับหน้าที่เป็น Head of Project ดูแลตั้งแต่การคิดและพัฒนาไอเดีย ออกแบบ UI/UX และพัฒนาเว็บไซต์ด้วย React, TypeScript และ Next.js พร้อมทั้งทำ Auth และจัดเก็บข้อมูลโดยใช้ Firebase ดึง API จาก Gemini รวมถึง Deploy เว็บไซต์เพื่อให้สามารถใช้งานได้จริง",
          "จากวิสัยทัศน์ที่ตรงกันของทีมผู้บริหารและครูแนะแนว โรงเรียนสวนกุหลาบวิทยาลัย ธนบุรี จึงได้ต่อยอดเว็บไซต์เป็น “Sabaijai X SKT Students” สำหรับนักเรียนภายในโรงเรียนโดยเฉพาะ เพื่อเป็นระบบสนับสนุนและดูแลช่วยเหลือนักเรียน พร้อมเพิ่มฟังก์ชันสำหรับครูแนะแนวเพื่อให้สามารถติดตามภาพรวมความรู้สึกของนักเรียนและทำงานได้อย่างมีประสิทธิภาพมากขึ้น",
          "โครงการนี้ยังได้รับคำแนะนำและการสนับสนุนจาก พญ. สิริกัญญา สมบูรณ์ยิ่ง จิตแพทย์เด็กและวัยรุ่น โรงพยาบาลนครพิงค์ เพื่อให้แนวคิดและการออกแบบเว็บไซต์นี้มีความเหมาะสมกับบริบทด้านสุขภาพจิตของผู้ใช้งานมากยิ่งขึ้น"
        ]
      }
    ],
    keywords: ["สุขภาพจิต", "Mood Diary", "AI Buddy", "Web Application", "ระบบดูแลนักเรียน"],
  },
  {
    id: "story-proj-thaiailens",
    slug: "thaiailens",
    name: "ThaiAI Lens · ห้องทดลองปัญญาประดิษฐ์ภาษาไทยผ่านสื่อภาพแบบโต้ตอบ",
    category: "project",
    projectStatus: "project",
    institution: "น้องวิน · สาธิต มศว ประสานมิตร (ฝ่ายมัธยม)",
    faculty: "NSC ครั้งที่ 28 · Interactive Visualization AI Learning",
    quote:
      "เว็บแอปพลิเคชันห้องทดลองปัญญาประดิษฐ์ภาษาไทยแบบโต้ตอบครบวงจร 11 หมวด 4 ระดับ พร้อมระบบสำรวจชุดข้อมูลไทย และ AI แนะนำคอนเซ็ปต์ในเบราว์เซอร์",
    image: "/images/projects/thai-ai-lens-cover.webp",
    url: "",
    projectSections: [
      {
        "title": "แนวคิดและที่มา",
        "paragraphs": [
          "เว็บแอปพลิเคชัน \"ThaiAI Lens\" ได้รับการพัฒนาขึ้นโดยมีวัตถุประสงค์เพื่อส่งเสริมให้ผู้เรียนชาวไทย ก้าวจากการเป็น \"ผู้ใช้เทคโนโลยีปัญญาประดิษฐ์\" ไปสู่การเป็น \"ผู้สร้างนวัตกรรมปัญญาประดิษฐ์\" ผ่านการเรียนรู้ด้วยสื่อภาพแบบโต้ตอบ สอดรับกับนโยบาย \"AI Love U\" ของกระทรวงการอุดมศึกษา วิทยาศาสตร์ วิจัยและนวัตกรรม ท่ามกลางสภาวะการขาดแคลนบุคลากรด้านปัญญาประดิษฐ์ของประเทศไทยที่สูงถึง 80,000 คน อย่างไรก็ตาม แหล่งเรียนรู้ปัญญาประดิษฐ์ที่ใช้รูปแบบการเรียนรู้ผ่านสื่อภาพแบบโต้ตอบ (Interactive Visualization based Learning) ซึ่งมีหลักฐานเชิงประจักษ์ว่ามีประสิทธิภาพสูงกว่าการเรียนแบบบรรยายนั้น ส่วนใหญ่เป็นภาษาอังกฤษและมุ่งอธิบายแนวคิดเพียงหัวข้อใดหัวข้อหนึ่งเป็นการเฉพาะ คณะผู้พัฒนาจึงออกแบบเว็บแอปพลิเคชันให้ทำหน้าที่เป็น \"ห้องทดลองปัญญาประดิษฐ์ภาษาไทย\" ที่รวบรวมเนื้อหาไว้อย่างครบวงจรในที่เดียว โดยผู้เรียนสามารถปรับพารามิเตอร์ของแบบจำลองและสังเกตผลลัพธ์ได้แบบเรียลไทม์",
          "เนื้อหาการเรียนรู้ในเว็บแอปพลิเคชันครอบคลุมการเรียนรู้ของเครื่อง (Machine Learning) และการเรียนรู้เชิงลึก (Deep Learning) ทั้ง 11 หมวด จัดเรียงเป็น 4 ระดับ ตั้งแต่ระดับรากฐาน (คณิตศาสตร์สำหรับปัญญาประดิษฐ์ การเรียนรู้ของเครื่องคลาสสิก และโครงข่ายประสาทเทียมพื้นฐาน) ระดับปัญญาประดิษฐ์ตามประเภทข้อมูล (ตาราง รูปภาพ ข้อความ และเสียง) ระดับเทคนิคขั้นสูง (ปัญญาประดิษฐ์เชิงสร้างสรรค์และปัญญาประดิษฐ์เชิงตัวแทน) ไปจนถึงระดับการประยุกต์ใช้และจริยธรรมของปัญญาประดิษฐ์ โดยผู้เรียนสามารถเลือกเรียนรู้ตามระดับเพื่อปูพื้นฐานอย่างเป็นระบบ หรือเลือกเข้าสู่หมวดที่สนใจได้โดยตรงตามความต้องการ"
        ]
      },
      {
        "title": "ฟังก์ชันหลัก",
        "items": [
          "สื่อภาพแบบโต้ตอบ (Interactive Visualization): ระบบนำเสนอเนื้อหาการเรียนรู้ของเครื่องและการเรียนรู้เชิงลึกในรูปแบบสื่อภาพที่ผู้เรียนสามารถปรับพารามิเตอร์ของแบบจำลอง อาทิ ค่าน้ำหนัก ค่าเรียนรู้ และจำนวนชั้นของโครงข่ายประสาทเทียม พร้อมสังเกตผลลัพธ์การเปลี่ยนแปลงได้แบบเรียลไทม์ ประกอบกับคำอธิบายว่าผลลัพธ์เปลี่ยนแปลงอย่างไรและเพราะเหตุใด",
          "พื้นที่สำรวจชุดข้อมูล (Thai Dataset Explorer): ระบบจัดเตรียมชุดข้อมูล 3 ชุด ได้แก่ Wisesight Sentiment Corpus, Wongnai Reviews และ CIFAR-10 พร้อมสื่อภาพการวิเคราะห์ในหลากหลายมุมมอง อาทิ การกระจายของป้ายกำกับ การลดมิติด้วย t-SNE และ UMAP ตารางความสับสน (Confusion Matrix) และแผนที่ความร้อนของแบบจำลอง ซึ่งช่วยให้ผู้เรียนเข้าใจขั้นตอนการทำงานของปัญญาประดิษฐ์ครบวงจร",
          "ค้นพบคอนเซ็ปต์ตามบริบท (Context Aware Concept Discovery): ระบบประยุกต์ใช้เทคนิคการฝังตัวเชิงความหมาย (Semantic Embedding) ในการแนะนำคอนเซ็ปต์ปัญญาประดิษฐ์ที่เหมาะสมกับบริบทและความสนใจของผู้เรียนแต่ละคน โดยรับข้อความโจทย์ภาษาไทยหรือภาษาอังกฤษเป็นข้อมูลนำเข้า"
        ]
      },
      {
        "title": "เทคโนโลยีที่ใช้",
        "paragraphs": [
          "ประกอบด้วย Next.js และ React สำหรับการพัฒนาส่วนติดต่อผู้ใช้, ไลบรารี D3.js และ Three.js สำหรับการสร้างสื่อภาพแบบโต้ตอบในสองและสามมิติ, ไลบรารี Transformers.js ร่วมกับโมเดล paraphrase-multilingual-MiniLM-L12-v2 สำหรับฟังก์ชันค้นพบคอนเซ็ปต์ตามบริบทที่ทำงานในเบราว์เซอร์ของผู้ใช้โดยไม่จำเป็นต้องส่งข้อมูลไปประมวลผลที่ฝั่งเซิร์ฟเวอร์ และ Python Offline Pipeline ที่ใช้ไลบรารี scikit-learn, umap-learn และ PyTorch ร่วมกับเทคนิค Gradient Weighted Class Activation Mapping (Grad-CAM) ในการประมวลผลและสร้างสื่อภาพการวิเคราะห์ชุดข้อมูลล่วงหน้า"
        ]
      },
      {
        "title": "การพัฒนาและการนำไปใช้",
        "paragraphs": [
          "เว็บแอปพลิเคชันใช้ภาษาไทยเป็นภาษาหลัก พร้อมรองรับการใช้งานเป็นภาษาอังกฤษเพื่อขยายโอกาสในการเข้าถึงผู้เรียนทั้งในและต่างประเทศ ผู้ใช้สามารถเข้าถึงเนื้อหาได้ผ่านเว็บเบราว์เซอร์ทุกที่ทุกเวลา และนำไปประยุกต์ใช้ได้ในหลากหลายบริบท อาทิ การใช้เป็นสื่อประกอบการเรียนการสอนในรายวิชาที่เกี่ยวข้องกับปัญญาประดิษฐ์ และการใช้เป็นแหล่งเรียนรู้สำหรับผู้สนใจทั่วไปที่ต้องการทำความเข้าใจหลักการเชิงลึก การพัฒนาเว็บแอปพลิเคชัน ThaiAI Lens จึงสอดคล้องกับแนวคิดนวัตกรรมเพื่อความยั่งยืน (Sustainable Innovation) ในเชิงสังคมผ่านการลดความเหลื่อมล้ำในการเข้าถึงความรู้ปัญญาประดิษฐ์คุณภาพสูง ในเชิงเศรษฐกิจผ่านการเพิ่มจำนวนบุคลากรพื้นฐานที่จะป้อนเข้าสู่โครงการระดับวิชาชีพของประเทศ และในเชิงสิ่งแวดล้อมผ่านการออกแบบระบบให้ทำงานในลักษณะเว็บแบบสถิต (Static Site) ที่ช่วยลดการใช้พลังงานของเซิร์ฟเวอร์"
        ]
      }
    ],
    keywords: ["ปัญญาประดิษฐ์ (Artificial Intelligence)", "การเรียนรู้ของเครื่อง (Machine Learning)", "การเรียนรู้เชิงลึก (Deep Learning)", "การเรียนรู้ผ่านสื่อภาพแบบโต้ตอบ (Interactive Visualization based Learning)", "เว็บแอปพลิเคชัน (Web Application)", "การฝังตัวเชิงความหมาย (Semantic Embedding)", "ปัญญาประดิษฐ์เชิงสร้างสรรค์ (Generative AI)", "ปัญญาประดิษฐ์เชิงตัวแทน (Agentic AI)", "จริยธรรมปัญญาประดิษฐ์ (AI Ethics)"],
  },
];
