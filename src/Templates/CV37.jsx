import React from 'react'

function CV37() {
  return (
    <>
      <div className="mx-auto my-4 min-h-[80vh] w-[calc(100%-1rem)] max-w-[794px] space-y-[clamp(16px,3vw,24px)] bg-[#0d1117] p-[clamp(20px,7vw,56px)] font-['JetBrains_Mono'] text-[clamp(9px,1.2vw,12.5px)] leading-relaxed text-[#e6edf3] shadow-[0_20px_50px_-18px_rgba(74,222,128,0.25)] sm:w-[calc(100%-2rem)] lg:mt-20">
      <header className="border border-[#4ade80] p-[clamp(16px,3vw,24px)]"><h1 className="text-[clamp(28px,4vw,36px)] font-bold text-[#4ade80]">Your Name</h1><p>full-stack developer</p><p className="break-all">you@example.com</p>
        <nav aria-label="Professional links" className="mt-4 flex flex-wrap gap-3 text-sm font-semibold">
          <a className="border border-[#4ade80] px-4 py-2 text-[#4ade80] transition hover:bg-[#4ade80] hover:text-[#0d1117] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4ade80]" href="https://github.com/yourusername" target="_blank" rel="noreferrer">GitHub</a>
          <a className="border border-[#4ade80] px-4 py-2 text-[#4ade80] transition hover:bg-[#4ade80] hover:text-[#0d1117] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4ade80]" href="https://yourportfolio.com" target="_blank" rel="noreferrer">Portfolio</a>
        </nav>
      </header>
      <section><h2 className="text-base font-bold text-[#4ade80]">// about</h2><p>I build web apps end to end.</p></section>
      <section><h2 className="text-base font-bold text-[#4ade80]">// stack</h2><p>TypeScript, React, Node.js, PostgreSQL, Docker</p></section>
      <section className="space-y-3"><h2 className="text-base font-bold text-[#4ade80]">// experience</h2>
        <div><b>Full-stack Developer @ [Company]</b><p>2024 – now</p><p>Built dashboard features and set up CI.</p></div>
        <div><b>Web Developer @ [Company]</b><p>2022 – 2024</p><p>Delivered client sites and a component kit.</p></div>
      </section>
      <section><h2 className="text-base font-bold text-[#4ade80]">// education</h2><p>BSc in Computer Science, [University Name], 2022</p></section>
    </div>
    </>
  )
}

export default CV37
