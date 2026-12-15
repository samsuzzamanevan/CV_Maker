import React from 'react'

function CV7() {
  return (
    <>
       <div className="mx-auto my-4 min-h-[80vh] w-[calc(100%-1rem)] max-w-[794px] bg-white font-[poppins] text-[clamp(8px,1.05vw,13px)] leading-relaxed text-zinc-800 shadow-[0_0_15px_rgba(0,0,0,0.2)] sm:w-[calc(100%-2rem)] sm:mt-8 lg:mt-20">
      <header className="bg-[#7c2d12] px-[clamp(20px,7vw,56px)] pt-[clamp(24px,6vw,48px)] pb-[clamp(20px,5vw,40px)] text-white">
        <h1 className="text-[clamp(28px,5vw,44px)] leading-tight font-bold">Your Name</h1><p className="text-[clamp(11px,1.5vw,17px)]">Product Designer</p>
        <p className="mt-2">you@example.com · +880 1XXX-XXXXXX · Dhaka</p>
        <p className="mt-2 break-all"><a className="underline underline-offset-2 transition-opacity hover:opacity-70" href="https://github.com/yourusername" target="_blank" rel="noreferrer">GitHub: github.com/yourusername</a></p>
        <p className="mt-2 break-all"><a className="underline underline-offset-2 transition-opacity hover:opacity-70" href="https://yourportfolio.com" target="_blank" rel="noreferrer">Portfolio: yourwebsite.com</a></p>
      </header>
      <main className="space-y-[clamp(16px,3vw,28px)] px-[clamp(20px,7vw,56px)] py-[clamp(18px,4vw,36px)]">
        <p className="text-[clamp(10px,1.2vw,15px)]">Designer focused on simple flows and readable interfaces.</p>
        <section className="space-y-[clamp(6px,1vw,12px)]"><h2 className="border-b-2 border-[#7c2d12] pb-1 text-[clamp(13px,1.6vw,19px)] font-bold text-[#7c2d12]">Experience</h2>
          <div><b>Product Designer · [Company]</b><p className="text-zinc-500">2023 – Present</p><p>Redesigned onboarding and built a component library.</p></div>
          <div><b>UI Designer · [Company]</b><p className="text-zinc-500">2021 – 2023</p><p>Designed web and mobile screens from brief to handoff.</p></div>
        </section>
        <div className="grid grid-cols-1 gap-[clamp(12px,3vw,32px)] sm:grid-cols-2">
          <section><h2 className="mb-2 border-b-2 border-[#7c2d12] pb-1 text-[clamp(13px,1.6vw,19px)] font-bold text-[#7c2d12]">Education</h2><b>BA in Graphic Design</b><p>[University Name]<br />2017 – 2021</p></section>
          <section><h2 className="mb-2 border-b-2 border-[#7c2d12] pb-1 text-[clamp(13px,1.6vw,19px)] font-bold text-[#7c2d12]">Skills</h2><p>Figma, prototyping, design systems, user research</p></section>
        </div>
      </main>
    </div>
    </>
  )
}

export default CV7
