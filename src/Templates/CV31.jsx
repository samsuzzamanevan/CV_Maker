import React from 'react'

function CV31() {
    return (
        <>
            <div className="mx-auto my-4 min-h-[80vh] w-[calc(100%-1rem)] max-w-[794px] space-y-[clamp(20px,4vw,36px)] bg-[#fdeaee] p-4 font-['Inter'] text-[13px] leading-relaxed text-zinc-800 shadow-[0_20px_50px_-18px_rgba(76,29,149,0.35)] sm:grid-cols-2 sm:p-7 lg:p-9">
                <header className="rounded-3xl bg-[#be123c] p-6 text-white shadow-lg shadow-[#be123c]/20 sm:col-span-2 sm:p-8">
                    <h1 className="font-['Plus_Jakarta_Sans'] text-[32px] leading-tight font-extrabold sm:text-[38px]">Your Name</h1>
                    <p className="mt-2 text-base">Digital Marketer · you@example.com</p>
                    <nav aria-label="Professional links" className="mt-4 flex flex-wrap gap-3 text-sm font-semibold">
                        <a className="rounded-full bg-white/15 px-4 py-2 transition hover:bg-white/25 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white" href="https://github.com/yourusername" target="_blank" rel="noreferrer">GitHub</a>
                        <a className="rounded-full bg-white/15 px-4 py-2 transition hover:bg-white/25 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white" href="https://yourportfolio.com" target="_blank" rel="noreferrer">Portfolio</a>
                    </nav>
                </header>
                <section className="rounded-3xl bg-white p-5 shadow-md shadow-rose-950/10 sm:col-span-2"><h2 className="text-[17px] font-bold text-[#be123c]">Profile</h2><p>Marketer who tests ideas and grows what works.</p></section>
                <section className="space-y-3 rounded-3xl bg-white p-5 shadow-md shadow-rose-950/10 sm:col-span-2"><h2 className="text-[17px] font-bold text-[#be123c]">Experience</h2>
                    <div><b>Digital Marketing Specialist · [Company]</b><p>2023 – Present. Ran paid and organic campaigns.</p></div>
                    <div><b>Social Media Executive · [Company]</b><p>2021 – 2023. Planned content and grew engagement.</p></div>
                </section>
                <section className="rounded-3xl bg-white p-5 shadow-md shadow-rose-950/10"><h2 className="text-[17px] font-bold text-[#be123c]">Skills</h2><p>SEO<br />Google Ads<br />Meta Ads<br />Analytics</p></section>
                <section className="rounded-3xl bg-white p-5 shadow-md shadow-rose-950/10"><h2 className="text-[17px] font-bold text-[#be123c]">Education</h2><p><b>BBA in Marketing</b><br />[University Name]<br />2017 – 2021</p></section>
            </div>
        </>
    )
}

export default CV31
