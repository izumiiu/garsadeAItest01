// Landing page แบบ static (frontend ล้วน ไม่มี backend/database)
// แบ่งเป็น section ย่อยๆ อ่านง่าย แก้ง่าย

const features = [
  {
    title: "พื้นที่ Co-working",
    desc: "โต๊ะทำงานและห้องประชุมสำหรับนักศึกษาและผู้ประกอบการ",
    icon: "💡",
  },
  {
    title: "ห้อง Maker Space",
    desc: "อุปกรณ์และเครื่องมือสำหรับสร้างต้นแบบนวัตกรรม",
    icon: "🛠️",
  },
  {
    title: "พื้นที่จัดกิจกรรม",
    desc: "เวทีสำหรับสัมมนา เวิร์กช็อป และงานแสดงผลงาน",
    icon: "🎤",
  },
];

function Navbar() {
  return (
    <header className="sticky top-0 z-10 w-full border-b border-black/10 bg-white/80 backdrop-blur dark:border-white/10 dark:bg-black/60">
      <nav className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
        <span className="text-xl font-bold tracking-tight">IDEA</span>
        <div className="hidden gap-8 text-sm font-medium text-zinc-600 dark:text-zinc-300 sm:flex">
          <a href="#about" className="hover:text-black dark:hover:text-white">
            เกี่ยวกับ
          </a>
          <a href="#features" className="hover:text-black dark:hover:text-white">
            บริการ
          </a>
          <a href="#contact" className="hover:text-black dark:hover:text-white">
            ติดต่อ
          </a>
        </div>
      </nav>
    </header>
  );
}

function Hero() {
  return (
    <section className="mx-auto flex max-w-5xl flex-col items-center gap-6 px-6 py-28 text-center">
      <span className="rounded-full border border-black/10 px-4 py-1 text-xs font-medium text-zinc-500 dark:border-white/15 dark:text-zinc-400">
        มหาวิทยาลัยนเรศวร · AGI
      </span>
      <h1 className="max-w-2xl text-4xl font-bold leading-tight tracking-tight sm:text-6xl">
        อาคาร IDEA
        <br />
        พื้นที่แห่งความคิดสร้างสรรค์
      </h1>
      <p className="max-w-xl text-lg text-zinc-600 dark:text-zinc-400">
        ศูนย์รวมนวัตกรรม การเรียนรู้ และการลงมือทำจริง
        เปิดให้นักศึกษาและบุคคลทั่วไปได้เข้ามาใช้พื้นที่
      </p>
      <div className="flex flex-col gap-3 sm:flex-row">
        <a
          href="#contact"
          className="flex h-12 items-center justify-center rounded-full bg-black px-8 text-sm font-medium text-white transition-colors hover:bg-zinc-800 dark:bg-white dark:text-black dark:hover:bg-zinc-200"
        >
          ติดต่อเรา
        </a>
        <a
          href="#features"
          className="flex h-12 items-center justify-center rounded-full border border-black/15 px-8 text-sm font-medium transition-colors hover:bg-black/5 dark:border-white/20 dark:hover:bg-white/10"
        >
          ดูบริการ
        </a>
      </div>
    </section>
  );
}

function About() {
  return (
    <section
      id="about"
      className="mx-auto max-w-5xl px-6 py-20 border-t border-black/10 dark:border-white/10"
    >
      <h2 className="text-2xl font-bold sm:text-3xl">เกี่ยวกับ IDEA</h2>
      <p className="mt-4 max-w-2xl text-zinc-600 dark:text-zinc-400">
        อาคาร IDEA เป็นพื้นที่ที่ออกแบบมาเพื่อสนับสนุนการเรียนรู้
        และการสร้างสรรค์นวัตกรรมของนักศึกษา รวมถึงเปิดโอกาสให้เกิดความร่วมมือ
        ระหว่างมหาวิทยาลัยกับชุมชนและภาคธุรกิจ
      </p>
    </section>
  );
}

function Features() {
  return (
    <section
      id="features"
      className="mx-auto max-w-5xl px-6 py-20 border-t border-black/10 dark:border-white/10"
    >
      <h2 className="text-2xl font-bold sm:text-3xl">บริการของเรา</h2>
      <div className="mt-10 grid gap-6 sm:grid-cols-3">
        {features.map((f) => (
          <div
            key={f.title}
            className="rounded-2xl border border-black/10 p-6 transition-shadow hover:shadow-lg dark:border-white/10"
          >
            <div className="text-3xl">{f.icon}</div>
            <h3 className="mt-4 text-lg font-semibold">{f.title}</h3>
            <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
              {f.desc}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section
      id="contact"
      className="mx-auto max-w-5xl px-6 py-20 border-t border-black/10 dark:border-white/10"
    >
      <h2 className="text-2xl font-bold sm:text-3xl">ติดต่อเรา</h2>
      <p className="mt-4 text-zinc-600 dark:text-zinc-400">
        อาคาร IDEA มหาวิทยาลัยนเรศวร
      </p>
      <a
        href="https://idea.agi.nu.ac.th"
        target="_blank"
        rel="noopener noreferrer"
        className="mt-2 inline-block font-medium underline underline-offset-4"
      >
        peerawat.ez@gmail.com
      </a>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-black/10 py-8 text-center text-sm text-zinc-500 dark:border-white/10 dark:text-zinc-400">
      © {new Date().getFullYear()} IDEA Building · Naresuan University
    </footer>
  );
}

export default function Home() {
  return (
    <div className="flex flex-1 flex-col">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <About />
        <Features />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
