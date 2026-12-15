import React from 'react'

function CV4() {
  return (
    <>
       <div className="mx-auto my-4 flex min-h-[80vh] w-[calc(100%-1rem)] max-w-[794px] bg-white font-['Space_Grotesk'] text-[clamp(8px,1.05vw,13px)] leading-relaxed text-zinc-800 shadow-[0_0_15px_rgba(0,0,0,0.2)] sm:w-[calc(100%-2rem)] lg:mt-20">
      <aside className="w-[34%] shrink-0 space-y-[clamp(12px,2vw,28px)] bg-[#27272a] px-[clamp(10px,2vw,28px)] py-[clamp(18px,4vw,48px)] text-white">
        <div className="flex size-[clamp(48px,8vw,96px)] items-center justify-center rounded-full border-2 border-white text-[clamp(18px,2.5vw,30px)] font-bold">YN</div>
        <div><h3 className="font-bold">Contact</h3><p>+880 1XXX-XXXXXX<br />you@example.com<br />Dhaka, Bangladesh<br />
        github.com/yourusername<br />yourwebsite.com
        </p></div>
        <div><h3 className="font-bold">Skills</h3><p>HTML & CSS<br />JavaScript<br />React<br />Node.js<br />Git</p></div>
        <div><h3 className="font-bold">Languages</h3><p>Bangla<br />English</p></div>
      </aside>
      <main className="min-w-0 flex-1 space-y-[clamp(12px,2vw,24px)] px-[clamp(12px,3vw,40px)] py-[clamp(18px,4vw,48px)]">
        <header><h1 className="text-[clamp(24px,4vw,40px)] leading-tight font-bold text-[#27272a]">Your Name</h1><p className="text-[clamp(10px,1.25vw,16px)]">Front-end Developer</p></header>
        <section><h2 className="text-[clamp(12px,1.5vw,18px)] font-bold text-[#27272a]">Profile</h2><p>Developer who builds clear, fast and accessible websites.</p></section>
        <section className="space-y-[clamp(6px,1vw,12px)]"><h2 className="text-[clamp(12px,1.5vw,18px)] font-bold text-[#27272a]">Experience</h2>
          <div><b>Front-end Developer · [Company]</b><p className="text-zinc-500">2024 – Present</p><p>Built reusable UI components and improved page speed.</p></div>
          <div><b>Junior Developer · [Company]</b><p className="text-zinc-500">2022 – 2024</p><p>Shipped responsive pages with the design team.</p></div>
        </section>
        <section><h2 className="text-lg font-bold text-[#27272a]">Education</h2><b>BSc in Computer Science</b><p>[University Name] · 2018 – 2022</p></section>
      </main>
    </div>
    </>
  )
}

export default CV4
