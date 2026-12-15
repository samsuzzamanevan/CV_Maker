import React from 'react'

function CV21() {
  return (
    <>
      <div className="mx-auto my-4 min-h-[80vh] w-[calc(100%-1rem)] max-w-[794px] space-y-[clamp(16px,3vw,28px)] border-t-[clamp(8px,1.5vw,14px)] border-[#0369a1] bg-white p-[clamp(20px,7vw,56px)] font-[poppins] text-[clamp(9px,1.2vw,13px)] leading-relaxed text-zinc-800 shadow-[0_0_15px_rgba(0,0,0,0.2)] sm:w-[calc(100%-2rem)] sm:mt-8 lg:mt-20">
      <header className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div><h1 className="font-[poppins] text-[clamp(28px,5vw,42px)] leading-tight font-extrabold text-[#0369a1]">Your Name</h1><p className="text-[clamp(10px,1.25vw,16px)]">Project Coordinator</p></div>
        <p className="break-all text-right">you@example.com<br />+880 1XXX-XXXXXX<br />Dhaka<br /><a className="underline underline-offset-2 transition-opacity hover:opacity-70" href="https://github.com/yourusername" target="_blank" rel="noreferrer">GitHub: github.com/yourusername</a><br /><a className="underline underline-offset-2 transition-opacity hover:opacity-70" href="https://yourportfolio.com" target="_blank" rel="noreferrer">Portfolio: yourwebsite.com</a></p>
      </header>
      <p>Organised coordinator who keeps timelines, people and documents moving.</p>
      <h2 className="text-[clamp(13px,1.6vw,19px)] font-bold text-[#0369a1]">Career timeline</h2>
      <ol className="space-y-[clamp(12px,2vw,24px)] border-l-[3px] border-[#0369a1] pl-[clamp(16px,3vw,28px)]">
        <li><p className="font-bold text-[#0369a1]">2024 – Present</p><b>Project Coordinator, [Company]</b><p>Tracked milestones and reported risks early.</p></li>
        <li><p className="font-bold text-[#0369a1]">2022 – 2024</p><b>Operations Officer, [Company]</b><p>Managed vendor schedules and handovers.</p></li>
        <li><p className="font-bold text-[#0369a1]">2017 – 2021</p><b>BBA in Management, [University Name]</b></li>
      </ol>
      <section><h2 className="text-[clamp(13px,1.6vw,19px)] font-bold text-[#0369a1]">Skills</h2><p>Planning, budgeting, communication, MS Office, Trello</p></section>
    </div>
    </>
  )
}

export default CV21
