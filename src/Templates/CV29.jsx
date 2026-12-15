import React from 'react'

function CV29() {
  return (
    <>
       <div className="mx-auto my-4 grid min-h-[80vh] w-[calc(100%-1rem)] max-w-[794px] grid-cols-1 content-start gap-[clamp(8px,1.5vw,16px)] bg-[#e8eefc] p-[clamp(16px,4vw,36px)] font-[poppins] text-[clamp(9px,1.2vw,13px)] leading-relaxed text-zinc-800 shadow-[0_0_15px_rgba(0,0,0,0.2)] sm:w-[calc(100%-2rem)] sm:mt-8 sm:grid-cols-2 lg:mt-20">
      <header className="col-span-2 rounded-2xl bg-[#537df1] p-[clamp(16px,4vw,32px)] text-white"><h1 className="font-[poppins] text-[clamp(26px,5vw,38px)] leading-tight font-extrabold">Your Name</h1><p className="text-[clamp(10px,1.25vw,16px)]">Digital Marketer · you@example.com</p><p className="break-all"><a className="underline underline-offset-2 transition-opacity hover:opacity-70" href="https://github.com/yourusername" target="_blank" rel="noreferrer">GitHub: github.com/yourusername</a></p><p className="break-all"><a className="underline underline-offset-2 transition-opacity hover:opacity-70" href="https://yourportfolio.com" target="_blank" rel="noreferrer">Portfolio: yourwebsite.com</a></p></header>
      <section className="col-span-2 rounded-2xl bg-white p-[clamp(12px,2.5vw,20px)]"><h2 className="text-[clamp(12px,1.5vw,17px)] font-bold text-[#1d4ed8]">Profile</h2><p>Marketer who tests ideas and grows what works.</p></section>
      <section className="col-span-2 space-y-[clamp(6px,1vw,12px)] rounded-2xl bg-white p-[clamp(12px,2.5vw,20px)]"><h2 className="text-[clamp(12px,1.5vw,17px)] font-bold text-[#1d4ed8]">Experience</h2>
        <div><b>Digital Marketing Specialist · [Company]</b><p>2023 – Present. Ran paid and organic campaigns.</p></div>
        <div><b>Social Media Executive · [Company]</b><p>2021 – 2023. Planned content and grew engagement.</p></div>
      </section>
      <section className="rounded-2xl bg-white p-[clamp(12px,2.5vw,20px)]"><h2 className="text-[clamp(12px,1.5vw,17px)] font-bold text-[#1d4ed8]">Skills</h2><p>SEO<br />Google Ads<br />Meta Ads<br />Analytics</p></section>
      <section className="rounded-2xl bg-white p-[clamp(12px,2.5vw,20px)]"><h2 className="text-[clamp(12px,1.5vw,17px)] font-bold text-[#1d4ed8]">Education</h2><p><b>BBA in Marketing</b><br />[University Name]<br />2017 – 2021</p></section>
    </div>
    </>
  )
}

export default CV29
