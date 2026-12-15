import React from 'react'

function CV19() {
    return (
        <>
            <div className="mx-auto my-4 flex min-h-[80vh] w-[calc(100%-1rem)] max-w-[794px] flex-col bg-white font-[poppins] text-[clamp(9px,1.2vw,13px)] leading-relaxed text-zinc-800 shadow-[0_0_15px_rgba(0,0,0,0.2)] sm:w-[calc(100%-2rem)] sm:mt-8 sm:flex-row lg:mt-20">
                <main className="w-full flex-1 space-y-[clamp(12px,2vw,24px)] py-[clamp(24px,6vw,56px)] pr-[clamp(12px,3vw,36px)] pl-[clamp(14px,4vw,48px)] sm:w-[66%]">
                    <header><h1 className="font-[poppins] text-[clamp(28px,5vw,42px)] leading-tight font-bold text-[#9d174d]">Your Name</h1><p className="text-[clamp(10px,1.25vw,16px)]">Software Engineer</p></header>
                    <section><h2 className="text-lg font-bold text-[#9d174d]">About</h2><p>Engineer who enjoys reliable back-end systems and clear code.</p></section>
                    <section className="space-y-[clamp(8px,1.5vw,16px)]"><h2 className="text-[clamp(12px,1.5vw,18px)] font-bold text-[#9d174d]">Work</h2>
                        <div><b>Software Engineer · [Company]</b><p className="text-zinc-500">2024 – Present</p><p>Designed APIs and added automated tests.</p></div>
                        <div><b>Associate Engineer · [Company]</b><p className="text-zinc-500">2022 – 2024</p><p>Maintained services and fixed production bugs.</p></div>
                    </section>
                    <section><h2 className="text-[clamp(12px,1.5vw,18px)] font-bold text-[#9d174d]">Projects</h2><p><b>Inventory API</b> – REST service.</p><p><b>Chat app</b> – real-time messaging.</p></section>
                </main>
                <aside className="w-full shrink-0 space-y-[clamp(12px,2vw,24px)] bg-[#fdf2f8] px-[clamp(10px,2vw,24px)] py-[clamp(24px,6vw,56px)] sm:w-[34%]">
                    <div><h2 className="font-bold text-[#9d174d]">Contact</h2><p className="break-all">you@example.com<br />+880 1XXX-XXXXXX<br />Dhaka<br /><a className="underline underline-offset-2 transition-opacity hover:opacity-70" href="https://github.com/yourusername" target="_blank" rel="noreferrer">GitHub: github.com/yourusername</a><br /><a className="underline underline-offset-2 transition-opacity hover:opacity-70" href="https://yourportfolio.com" target="_blank" rel="noreferrer">Portfolio: yourwebsite.com</a></p></div>
                    <div><h2 className="font-bold text-[#9d174d]">Stack</h2><p>Java<br />Python<br />PostgreSQL<br />Docker<br />Git</p></div>
                    <div><h2 className="font-bold text-[#9d174d]">Education</h2><p><b>BSc in CSE</b><br />[University Name]<br />2018 – 2022</p></div>
                </aside>
            </div>
        </>
    )
}

export default CV19
