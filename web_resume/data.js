/**
 * =========================================================================
 * ไฟล์ตั้งค่าข้อมูล Portfolio (แก้ไขข้อมูลส่วนตัวและผลงานได้ที่ไฟล์นี้ไฟล์เดียว!)
 * =========================================================================
 * คำแนะนำ:
 * 1. เปลี่ยนชื่อ ตำแหน่ง อีเมล ลิงก์เรซูเม่ และลิงก์โซเชียลในส่วน profile
 * 2. ใส่ลิงก์เว็บโปรเจกต์จบจริงที่ liveUrl และ GitHub ที่ repoUrl
 * 3. ใส่ลิงก์แชร์จาก Figma (ต้องตั้งสิทธิ์เป็น "Anyone with the link can view")
 *    ระบบจะแปลงเป็นหน้า Figma Embed Preview ให้อัตโนมัติ!
 * 4. นำรูปภาพหน้าจอจริงมาวางในโฟลเดอร์ ./assets/ แล้วเปลี่ยนชื่อไฟล์ใน image
 */

window.PORTFOLIO_DATA = {
  profile: {
    initials: "PA",
    fullName: "พัชรพงษ์ พูนทรัพย์อมร",
    roleShort: "Portfolio",
    roleTitle: "UI/UX Designer & Frontend Developer",
    // ถ้ามีรูปโปรไฟล์จริง ให้นำไฟล์ใส่ ./assets/profile.jpg แล้วเปลี่ยน path นี้เป็น "./assets/profile.jpg"
    avatarImage: "assets/profile.jpg",
    // ตั้งเป็น true ถ้าอยากใช้รูปเดียวกันแทนตัวย่อ PA ตรงมุมซ้ายบนด้วย (false = คงตัวย่อ PA แบบโลโก้)
    useAvatarInHeader: true,
    availability: "พร้อมเริ่มงาน · Open to Work",
    headline: "เริ่มจากงานออกแบบที่ชอบ \nสู่เว็บที่ใช้งานได้จริง",
    subtitle:
      "ผมเพิ่งเรียนจบไอทีครับ สนใจงานสาย UI/UX และ Frontend ชอบเห็นงานที่ออกแบบใน Figma ออกมาเป็นเว็บที่คนกดใช้ได้จริง ลองแวะดูโปรเจกต์จบที่ผมทำขึ้นเว็บไว้ด้านล่างได้เลยครับ",
    email: "patch.amorn01@gmail.com",
    resumeUrl: "./assets/resume.pdf?v=2",
    location: "กรุงเทพมหานคร, ประเทศไทย",
    facts: [
      { label: "ตำแหน่งที่สนใจ", value: "UI/UX / Frontend" },
      { label: "ระดับการศึกษา", value: "ปริญญาตรี (บัณฑิตจบใหม่)" },
      { label: "สถานที่ทำงาน", value: "พร้อมย้ายจังหวัด (Hybrid/Remote)" },
      { label: "สถานะโปรเจกต์จบ", value: "Deploy ขึ้นเซิร์ฟเวอร์แล้ว" },
    ],
    socials: [
      { label: "GitHub", url: "https://github.com/Hammy3030" },

      { label: "Figma", url: "https://www.figma.com/@yourusername" },
    ],
  },

  seniorProject: {
    eyebrow: "โปรเจกต์จบปี 4 · Senior Project",
    title: "แอปพลิเคชันเว็บเพื่อการเรียนรู้ภาษาไทยสำหรับนักเรียนระดับชั้นประถมศึกษาปีที่ 1",
    subtitle:
      "เว็บแอปพลิเคชันส่งเสริมการเรียนรู้ภาษาไทยสำหรับโรงเรียนขนาดเล็ก รองรับทั้งคอมพิวเตอร์และมือถือ มาพร้อมระบบจัดการบทเรียน บทเรียนโต้ตอบ (CAI) แบบทดสอบก่อน–หลังเรียน โดยออกแบบ UI/UX ด้วย Figma และ Deploy ขึ้นใช้งานจริงบนเซิร์ฟเวอร์แล้ว",
    year: "2025-2026",
    role: "UX/UI Designer & Full-Stack Dev",
    duration: "5 เดือน (ปี 4)",
    statusLabel: "Live on Server",
    displayDomain: "https://bearthai-frontend.vercel.app",
    liveUrl: "https://bearthai-frontend.vercel.app", // 🔁 ใส่ลิงก์เว็บโปรเจกต์จบจริงของคุณตรงนี้
    repoUrl: "https://github.com/Hammy3030/final_frontend.git", // 🔁 ใส่ลิงก์ GitHub ตรงนี้
    figmaUrl: "", // 🔁 ใส่ลิงก์ไฟล์ Figma ของโปรเจกต์จบได้ (ถ้ามี)
    image: "./assets/senior-project-preview.jpg",
    metrics: [
      { value: "Online", label: "Deploy ใช้งานจริงแล้ว" },
      { value: "2 Roles", label: "รองรับครูและนักเรียน" },
      { value: "Design First", label: "ออกแบบใน Figma ก่อนพัฒนา" },
    ],
    stack: ["JavaScript", "Node.js", "Express.js", "Vite", "Tailwind CSS", "Vercel", "MongoDB", "Figma"],
    caseStudy: {
      problem:
        "การฝึกทักษะภาษาไทยของนักเรียนชั้น ป.1 แบบเดิมยังพึ่งพาใบงานและแบบฝึกหัดกระดาษ ทำให้เด็กขาดสื่อโต้ตอบที่สนุกและไม่ได้รับผลตอบรับทันที โดยเฉพาะการฝึกเขียนและออกเสียง ขณะเดียวกันคุณครูต้องใช้เวลามากในการจัดการรายชื่อ สร้างสื่อการสอน ตรวจงาน และรวบรวมคะแนนเพื่อติดตามพัฒนาการนักเรียนรายบุคคล",
      approach:
        "ออกแบบแพลตฟอร์ม Web CAI ให้เหมาะกับผู้ใช้งานหลัก 2 กลุ่ม คือ นักเรียน ป.1 (เน้นสีสัน แอนิเมชัน และการโต้ตอบที่เข้าใจง่าย) และคุณครู (เน้นการจัดการห้องเรียนและดูรายงาน) จากนั้นพัฒนาแบบ Full-stack ด้วย React (Vite) + Tailwind CSS + Framer Motion เชื่อมต่อกับ Express.js และ MongoDB พร้อมผสาน AI (Gemini API) สำหรับตรวจลายมือและนำเข้ารายชื่อนักเรียนจาก PDF, เสียงอ่าน ElevenLabs TTS, ระบบเรียลไทม์ด้วย Socket.io รวมถึงเขียนชุดทดสอบและวางแนวทาง CI/CD และ Deployment",
      outcome:
        "ได้เว็บแอปพลิเคชันเรียนภาษาไทยครบวงจรที่นักเรียนสามารถเรียนบทเรียน ฟังเสียงอ่าน ฝึกเขียนลายมือพร้อมให้ AI ช่วยตรวจ เล่นมินิเกมลากวาง ทำแบบทดสอบ และรับรางวัลสะสมดาว/เหรียญได้ในที่เดียว ส่วนคุณครูสามารถจัดการห้องเรียน นำเข้ารายชื่อนักเรียนจาก PDF สร้างบทเรียน เกม และแบบทดสอบ ส่งประกาศแจ้งเตือนแบบเรียลไทม์ และติดตามรายงานพัฒนาการรายบุคคลได้อย่างเป็นระบบ",
      learnings:
        "ได้เรียนรู้การออกแบบ UX สำหรับกลุ่มผู้ใช้ที่แตกต่างกันมาก (เด็ก ป.1 กับคุณครู) การเชื่อมต่อหลายบริการภายนอกเข้ากับ Backend เช่น AI ตรวจลายมือและ Text-to-Speech การจัดการ Auth/Role และ Rate Limit บน API รวมถึงการวางโครงสร้างโปรเจกต์ให้พร้อมใช้งานจริงทั้งการทดสอบด้วย Vitest, Real-time Socket.io, Logging และกระบวนการ CI/CD แยก Staging/Production",
    },
  },

  figmaFilters: [
    { key: "all", label: "ทั้งหมด" },
    { key: "web", label: "UI/UX & Web" },
    { key: "game", label: "Game UI & Graphic" },
    { key: "Design", label: "Template Design" },
  ],

  figmaProjects: [
    {
      id: "figma-web",
      title: "โปรเจกต์จบ BearThai (ฝั่งนักเรียน) — เวอร์ชันเว็บ",
      category: "web",
      categoryLabel: "UI/UX Designer & Frontend Developer",
      year: "2026",
      role: "UI/UX Designer",
      duration: "5 เดือน",
      shortDesc:
        "ออกแบบและพัฒนาหน้าเว็บแอปพลิเคชันสำหรับนักเรียน ป.1 เพื่อเข้าสู่ระบบและเรียนรู้ภาษาไทย เน้นหน้าตาที่ใช้งานง่าย ปุ่มกดชัดเจน และรองรับการใช้งานบนเว็บ",
      image: "./assets/figma-project-1.jpg",
      // 🔁 แทนที่ด้วยลิงก์ Share จาก Figma (Anyone with the link can view)
      figmaUrl: "https://www.figma.com/design/TIf1tQTANe0Sxt7UePR75x/project?node-id=0-1&t=PGXon4RoWrDWfoAJ-1",
      tools: ["Figma", "Responsive Web", "UI/UX Design", "Tailwind CSS", "Vercel"],
      caseStudy: {
        problem:
          "โรงเรียนขนาดเล็กยังขาดสื่อการเรียนรู้ภาษาไทยที่สนุกและเข้าใจง่ายสำหรับเด็ก ป.1 รวมถึงครูและนักเรียนต้องการระบบที่ช่วยจัดการบทเรียน มอบหมายงาน และติดตามคะแนนได้สะดวกในที่เดียว",
        approach:
          "ออกแบบ UI/UX ใน Figma ให้สีสันสดใส ปุ่มกดใหญ่ อ่านง่ายเหมาะกับเด็กเล็ก รองรับการใช้งานทั้งบนคอมพิวเตอร์และมือถือ พร้อมแบ่งสิทธิ์การใช้งานของครูและนักเรียนให้ชัดเจน ก่อนนำไปพัฒนาและ Deploy เป็นเว็บแอปพลิเคชันจริง",
        outcome:
          "ได้เว็บแอปพลิเคชัน BearThai ที่ใช้งานได้จริง ครบทั้งระบบบทเรียนโต้ตอบ (CAI) แบบทดสอบก่อน–หลังเรียน ระบบบันทึกคะแนน และการแจ้งเตือนแบบเรียลไทม์",
        learnings:
          "ได้เรียนรู้กระบวนการทำงานจริงตั้งแต่การวิเคราะห์ผู้ใช้ต่างวัย (ครูและเด็ก ป.1) การส่งต่อดีไซน์จาก Figma ไปเขียนโค้ด และการแก้ปัญหาระหว่าง Deploy ระบบขึ้นเซิร์ฟเวอร์จริง",
      },
    },
    {
      id: "figma-Game-Graphic",
      title: "Game UI & Graphic (ออกแบบป้าย Game ROV)",
      category: "game",
      categoryLabel: "Design game",
      year: "2022-2026",
      role: "Graphic Designer",
      duration: "2 วัน",
      shortDesc:
        "ออกแบบกราฟิกและจัดองค์ประกอบภาพสำหรับป้ายโปรโมตเกม ROV ใน Figma โดยเน้นการซ้อนเลเยอร์ตัวละคร คุมโทนสี และจัดวางข้อความให้โดดเด่นสะดุดตา",
      image: "./assets/figma-project-2.jpg",
      figmaUrl: "https://www.figma.com/design/ARpFi7cnrpec58rpzCLGEi/rov?node-id=0-1&t=L8d5kHMnXLmKi9j7-1",
      tools: ["Figma", "Graphic Design", "Layout & Composition", "Color Grading"],
      caseStudy: {
        problem:
          "ต้องการออกแบบป้ายสำหรับเกม ROV ที่มีองค์ประกอบภาพและตัวละครจำนวนมากให้ดูโดดเด่น น่าสนใจ และสื่ออารมณ์ของเกมได้ทันทีที่เห็น",
        approach:
          "ใช้ Figma ในการจัดวางองค์ประกอบภาพ (Composition) ซ้อนเลเยอร์ตัวละครกับฉากหลัง ปรับแสงและคุมโทนสีให้กลมกลืน พร้อมเลือกฟอนต์และตำแหน่งข้อความให้อ่านง่ายไม่จมกับพื้นหลัง",
        outcome:
          "ได้ชิ้นงานป้ายเกมที่จัดวางองค์ประกอบลงตัว คุมโทนสีชัดเจน และสามารถนำไปใช้โปรโมตหรือตกแต่งหน้าเพจ/สตรีมได้จริง",
        learnings:
          "ได้ฝึกสายตาด้านการจัดองค์ประกอบภาพ (Visual Hierarchy) การคุมโทนสีให้เข้ากัน และการใช้เครื่องมือจัดการเลเยอร์ใน Figma ได้คล่องแคล่วขึ้น",
      },
    }, {
      id: "figma-web-old",
      title: "ออกแบบแอปพลิเคชันโปรเจกต์จบ BearThai (เก่า)",
      category: "web",
      categoryLabel: "UI/UX Designer & Frontend Developer",
      year: "2025",
      role: "UI/UX Designer",
      duration: "5 เดือน",
      shortDesc:
        "แนวคิดการออกแบบแอปพลิเคชันในระยะเริ่มต้น ทั้งส่วนสร้างแบบทดสอบ แยกภาพด้วย AI และเกมจับคู่ ที่มีการ prototype เบื้องต้นไว้ ก่อนปรับเปลี่ยนมาพัฒนาเป็นเว็บแอปพลิเคชันในเวอร์ชันจริง",
      image: "./assets/figma-project-5.jpg",
      // 🔁 แทนที่ด้วยลิงก์ Share จาก Figma (Anyone with the link can view)
      figmaUrl: "https://www.figma.com/design/1tyAPgZClENdNK8lE9uEQe/%E0%B8%AD%E0%B8%AD%E0%B8%81%E0%B9%81%E0%B8%9A%E0%B8%9A%E0%B9%82%E0%B8%9B%E0%B8%A3%E0%B9%80%E0%B8%88%E0%B8%84?node-id=0-1&t=dERsp2ayw8FxYyWB-1",
      tools: ["Figma", "UI/UX Design"],
      caseStudy: {
        problem:
          "โรงเรียนขนาดเล็กยังขาดสื่อการเรียนรู้ภาษาไทยที่สนุกและเข้าใจง่ายสำหรับเด็ก ป.1 รวมถึงครูและนักเรียนต้องการระบบที่ช่วยจัดการบทเรียน มอบหมายงาน และติดตามคะแนนได้สะดวกในที่เดียว",
        approach:
          "ออกแบบ UI/UX ใน Figma ให้สีสันสดใส ปุ่มกดใหญ่ อ่านง่ายเหมาะกับเด็กเล็ก รองรับการใช้งานทั้งบนคอมพิวเตอร์และมือถือ พร้อมแบ่งสิทธิ์การใช้งานของครูและนักเรียนให้ชัดเจน ก่อนนำไปพัฒนาและ Deploy เป็นเว็บแอปพลิเคชันจริง",
        outcome:
          "ได้ลองออกแบบแอปพลิเคชัน BearThai  ครบทั้งระบบบทเรียนโต้ตอบ (CAI) แบบทดสอบก่อน–หลังเรียน ระบบบันทึกคะแนน และการแจ้งเตือนแบบเรียลไทม์",
        learnings:
          "ได้เรียนรู้กระบวนการทำงานจริงตั้งแต่การวิเคราะห์ผู้ใช้ต่างวัย (ครูและเด็ก ป.1) ",
      },
    },
    {
      id: "figma-Game",
      title: "Character Selection – Game UI Concept",
      category: "game",
      categoryLabel: "Design Game",
      year: "2023",
      role: "UI Designer",
      duration: "5 วัน)",
      shortDesc:
        "ทดลองออกแบบหน้าจอเลือกตัวละครเกมใน Figma เน้นการจัดเลย์เอาต์การ์ดตัวละครให้สมดุล ใช้โทนสีนีออนตัดกับพื้นหลังเข้ม และวางปุ่มกดเลือกให้ชัดเจน",
      image: "./assets/figma-project-3.jpg",
      figmaUrl: "https://www.figma.com/design/iOiGdbilucyWXFp5Pr2Cyo/%E0%B8%AD%E0%B8%AD%E0%B8%81%E0%B9%81%E0%B8%9A%E0%B8%9A%E0%B9%80%E0%B8%81%E0%B8%A1%E0%B8%9B%E0%B8%B52%E0%B9%80%E0%B8%97%E0%B8%AD%E0%B8%A11?t=PGXon4RoWrDWfoAJ-1",
      tools: ["Figma Variables", "Variants", "Design Tokens", "WCAG Contrast"],
      caseStudy: {
        problem:
          "ต้องการฝึกออกแบบหน้าจอเกม (Game UI) สำหรับหน้าเลือกตัวละคร ที่สามารถแสดงข้อมูลตัวละครหลายตัวพร้อมกันได้ชัดเจนโดยไม่ดูรก และมีบรรยากาศเข้ากับเกมแนวอนิเมะ",
        approach:
          "ออกแบบการ์ดตัวละครใน Figma โดยวางเลย์เอาต์เป็นคอลัมน์ที่สมดุล ใช้กรอบและเอฟเฟกต์สีนีออนตัดกับพื้นหลังสีเข้ม พร้อมจัดวางปุ่ม SELECT ให้อยู่ในตำแหน่งที่สังเกตเห็นและกดได้ง่ายที่สุด",
        outcome:
          "ได้หน้าจอ UI คอนเซปต์สำหรับเลือกตัวละครเกมที่สวยงาม แยกแยะตัวละครแต่ละตัวได้ชัดเจน และคุมสไตล์ภาพรวม (Visual Theme) ได้เป็นอันหนึ่งอันเดียวกัน",
        learnings:
          "ได้เรียนรู้การจัดวาง UI ให้แตกต่างจากเว็บทั่วไป โดยเน้นความสวยงามและธีมของเกมควบคู่ไปกับความชัดเจนในการกดใช้งาน",
      },
    },
    {
      id: "figma-design",
      title: "UI Practice – จำลองหน้าจอโปรแกรม Canva",
      category: "Design",
      categoryLabel: "Template Design",
      year: "2023",
      role: "UI Designer (Practice)",
      duration: "3 วัน",
      shortDesc:
        "ฝึกฝนทักษะการใช้ Figma ด้วยการจำลองโครงสร้างหน้าจอและแถบเครื่องมือของโปรแกรม Canva เพื่อเรียนรู้การจัดระยะห่างและวางเลย์เอาต์ให้ใช้งานง่าย",
      image: "./assets/figma-project-4.jpg",
      figmaUrl: "https://www.figma.com/design/lUSM9cJTAMUzbwp8rZmVFv/%E0%B8%AD%E0%B8%AD%E0%B8%81%E0%B9%81%E0%B8%9A%E0%B8%9A%E0%B9%82%E0%B8%9B%E0%B8%A3%E0%B9%81%E0%B8%81%E0%B8%A3%E0%B8%A1%E0%B8%97%E0%B8%B5%E0%B9%88%E0%B9%83%E0%B8%8A%E0%B9%89%E0%B8%9B%E0%B8%B52%E0%B9%80%E0%B8%97%E0%B8%AD%E0%B8%A11?t=PGXon4RoWrDWfoAJ-1",
      tools: ["Figma", "UI Recreation", "Layout & Spacing", "Interface Design"],
      caseStudy: {
        problem:
          "อยากเข้าใจโครงสร้างและวิธีการจัดวางเครื่องมือของโปรแกรมแต่งภาพยอดนิยมอย่าง Canva ว่าออกแบบแถบเมนูและพื้นที่ทำงานอย่างไรให้คนใช้งานได้ง่าย",
        approach:
          "แกะโครงสร้างหน้าจอโปรแกรม Canva ทั้งแถบเมนูด้านข้าง แถบเครื่องมือด้านบน และพื้นที่ทำงานตรงกลาง แล้วสร้างขึ้นมาใหม่ทั้งหมดใน Figma โดยสังเกตเรื่องระยะห่าง (Spacing) ขนาดปุ่ม และลำดับความสำคัญของเครื่องมือ",
        outcome:
          "ได้หน้าจอจำลองโปรแกรม Canva ใน Figma ที่มีสัดส่วนและการจัดวางใกล้เคียงต้นฉบับ สามารถนำไปใช้เป็นฐานในการออกแบบหน้าจอ Web App อื่น ๆ ต่อได้",
        learnings:
          "ได้ฝึกความละเอียดในการวัดระยะห่าง การจัดระเบียบเครื่องมือที่มีจำนวนมากบนหน้าจอเดียว และทำให้ใช้คำสั่งพื้นฐานใน Figma ได้แม่นยำขึ้นมาก",
      },
    },
  ],

  about: {
    bio: "ผมเพิ่งเรียนจบสาขาไอที มีความตั้งใจที่จะสร้างสรรค์งานออกแบบใน Figma ให้เรียบร้อยและพัฒนาออกมาเป็นเว็บที่ใช้งานได้จริง ถึงแม้ประสบการณ์ในสายงานจะยังเริ่มต้น แต่จากการทำโปรเจกต์จบจน Deploy ใช้งานจริงได้ ทำให้ผมเห็นภาพรวมและสนุกกับการเรียนรู้สิ่งใหม่ ๆ พร้อมเปิดรับโอกาสในตำแหน่ง Junior UI/UX Designer หรือ Frontend Developer ครับ",
    education: [
      {
        degree: "วิทยาศาสตรบัณฑิต สาขาวิชาเทคโนโลยีสารสนเทศและนวัตกรรมอัจฉริยะ",
        school: "มหาวิทยาลัยขอนแก่น",
        year: "2023 – 2026",
        note: "เกรดเฉลี่ย (GPAX): 2.55 · โปรเจกต์จบ: แอปพลิเคชันเว็บเพื่อการเรียนรู้ภาษาไทยสำหรับนักเรียนระดับชั้นประถมศึกษาปีที่ 1",
      },
    ],
    skillGroups: [
      {
        title: "Design & Media",
        items: [
          "Figma",
          "UI/UX Design",
          "Wireframing",
          "Design System",
          "Canva",
          "Interactive Prototype",
          "Auto Layout & Variants",
          "Responsive Web",
        ],
      },
      {
        title: "Frontend & Deployment",
        items: [
          "HTML5 / CSS3",
          "JavaScript",
          "Tailwind CSS",
          "Vercel",
          "Node.js / Express",
          "Git & GitHub",
          "REST API Integration",

        ],
      },
      {
        title: "Working Style",
        items: [
          "AI Tools (Antigravity IDE, ChatGPT, Gemini, Claude)",
          "Microsoft Office ",
          "Communication",
          "Problem Solving",
          "Team Collaboration",
          "Positive Attitude",
          "Emotional Intelligence"
        ],
      },
    ],
  },

  contact: {
    desc: "หากต้องการสอบถามรายละเอียดผลงานเพิ่มเติม นัดสัมภาษณ์ หรือขอไฟล์เรซูเม่ฉบับเต็ม สามารถคัดลอกอีเมลหรือติดต่อผ่านช่องทางด้านล่างได้เลยครับ",
    links: [
      { label: "GitHub", url: "https://github.com/Hammy3030" },
      { label: "Figma Profile", url: "https://www.figma.com/@yourusername" },
      { label: "Resume (PDF)", url: "./assets/resume.pdf?v=2" },
      { label: "Line: patcharapong_3030", url: "https://line.me/ti/p/~patcharapong_3030" },
      { label: "โทร: 062-532-6758", url: "tel:0625326758" },
    ],
  },
};
