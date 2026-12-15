import React from 'react'

function CV12() {
    return (
        <>
            <div className="mx-auto my-4 min-h-[80vh] w-[calc(100%-1rem)] max-w-198.5 space-y-[clamp(16px,3vw,24px)] bg-white px-[clamp(20px,7vw,72px)] py-[clamp(24px,6vw,64px)] font-[poppins] text-[clamp(9px,1.2vw,13px)] leading-relaxed text-zinc-800 shadow-[0_0_15px_rgba(0,0,0,0.2)] sm:w-[calc(100%-2rem)] sm:mt-8 lg:mt-20">
                <header className="border-b-[3px] border-double border-[#064e3b] pb-4 text-center">
                    <h1 className="text-[clamp(26px,5vw,38px)] leading-tight font-bold text-[#064e3b]">Your Name</h1><p>Dhaka · +880 1XXX-XXXXXX · you@example.com</p>
                    <p className="break-all"><a className="underline underline-offset-2 transition-opacity hover:opacity-70" href="https://github.com/yourusername" target="_blank" rel="noreferrer">GitHub: github.com/yourusername</a></p>
                    <p className="break-all"><a className="underline underline-offset-2 transition-opacity hover:opacity-70" href="https://yourportfolio.com" target="_blank" rel="noreferrer">Portfolio: yourwebsite.com</a></p>
                </header>
                <section className="text-center"><h2 className="text-[17px] font-bold text-[#064e3b]">Summary</h2><p>Marketing professional with experience in campaigns and content.</p></section>
                <section className="space-y-[clamp(6px,1vw,12px)]"><h2 className="text-center text-[clamp(12px,1.5vw,17px)] font-bold text-[#064e3b]">Experience</h2>
                    <div><div className="flex justify-between"><b>Marketing Executive, [Company]</b><span>2023 – Present</span></div><p>Planned campaigns and reported results to leadership.</p></div>
                    <div><div className="flex justify-between"><b>Content Officer, [Company]</b><span>2021 – 2023</span></div><p>Wrote web and email copy with designers and vendors.</p></div>
                </section>
                <section><h2 className="text-center text-[clamp(12px,1.5vw,17px)] font-bold text-[#064e3b]">Education</h2><div className="flex justify-between gap-2"><b>BBA in Marketing, [University Name]</b><span className="shrink-0">2016 – 2020</span></div></section>
                <section className="text-center"><h2 className="text-[clamp(12px,1.5vw,17px)] font-bold text-[#064e3b]">Skills</h2><p>Campaigns · Copywriting · SEO · Excel · Analytics</p></section>
            </div>
        </>
    )
}

export default CV12
