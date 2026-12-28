# เว็บสะสมผลงาน (Portfolio Website)

เว็บไซต์แฟ้มสะสมผลงานสำหรับสมัครงาน ออกแบบสไตล์ **Warm Editorial Minimalism** ที่สะอาด เรียบร้อย อ่านง่าย และเน้นโชว์ **โปรเจกต์จบปี 4 ที่เปิดใช้งานจริงบนเซิร์ฟเวอร์** ควบคู่กับ **งานออกแบบ Figma** พร้อมหน้าต่างอ่าน Case Study และรองรับการฝัง Figma Embed แบบกดเล่น Prototype ได้จริง

## โครงสร้างไฟล์
- `index.html` — โครงสร้างหลักของเว็บไซต์
- `styles.css` — สไตล์ โทนสี ฟอนต์ และการรองรับมือถือ/แท็บเล็ต
- `data.js` — **ไฟล์เดียวที่ต้องแก้ไข** เพื่อใส่ชื่อ ประวัติ ลิงก์โปรเจกต์จบ ลิงก์ Figma และอีเมลของคุณ
- `script.js` — ระบบดึงข้อมูล กรองหมวดหมู่ เปิด Case Study Modal, Figma Embed และปุ่มคัดลอกอีเมล
- `assets/` — โฟลเดอร์เก็บภาพตัวอย่างผลงาน รูปโปรไฟล์ และไฟล์ Resume PDF

## วิธีปรับแต่งให้เป็นข้อมูลของคุณเอง
1. เปิดไฟล์ `data.js`
2. แก้ไขข้อมูลในส่วน `profile`:
   - `fullName`, `initials`, `roleTitle`, `email`, `socials`
   - วางไฟล์เรซูเม่ไว้ที่ `./assets/resume.pdf` แล้วเปลี่ยน `resumeUrl` เป็น `"./assets/resume.pdf"`
   - วางรูปโปรไฟล์ไว้ที่ `./assets/profile.jpg` แล้วใส่ `avatarImage: "./assets/profile.jpg"`
3. แก้ไขส่วน `seniorProject`:
   - ใส่ลิงก์เว็บที่ Deploy จริงใน `liveUrl` และโดเมนที่โชว์ในกรอบเบราว์เซอร์ที่ `displayDomain`
   - ใส่ลิงก์ GitHub ใน `repoUrl` และภาพหน้าจอจริงที่ `image`
4. แก้ไขส่วน `figmaProjects`:
   - ใน Figma กด **Share** → ตั้งสิทธิ์เป็น **Anyone with the link can view** → กด **Copy link**
   - นำลิงก์มาวางในช่อง `figmaUrl` เว็บจะสร้างแท็บ **Figma Preview** ที่ฝังไฟล์จริงให้อัตโนมัติ

## วิธีนำขึ้นเซิร์ฟเวอร์ฟรี (Deploy)
เพราะเป็นเว็บ Static (HTML/CSS/JS) จึงเปิดใช้งานและ Deploy ได้ง่ายมาก:
- **Vercel / Netlify**: ลากโฟลเดอร์นี้ขึ้นเว็บ หรือเชื่อมกับ GitHub Repository ได้ฟรีทันที
- **GitHub Pages**: อัปโหลดขึ้น GitHub Repo แล้วเปิดใช้งาน Settings → Pages → เลือก branch `main`
