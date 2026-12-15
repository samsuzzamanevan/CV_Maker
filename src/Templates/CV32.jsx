import React from 'react'

function CV32() {
    return (
        <>
            <div className="mx-auto my-4 grid min-h-[80vh] w-[calc(100%-1rem)] max-w-[794px] grid-cols-1 content-start gap-4 bg-[#ede9e4] p-4 font-['Inter'] text-[13px] leading-relaxed text-zinc-800 shadow-[0_20px_50px_-18px_rgba(41,37,36,0.35)] sm:w-[calc(100%-2rem)] sm:grid-cols-2 sm:p-7 lg:mt-20 lg:p-9">
                <header className="bg-[#292524] p-6 text-white shadow-lg shadow-stone-950/20 sm:col-span-2 sm:p-8">
                    <h1 className="font-['Lexend'] text-[32px] leading-tight font-bold sm:text-[38px]">Your Name</h1>
                    <p className="mt-2 text-base">Digital Marketer · you@example.com</p>
                    <nav aria-label="Professional links" className="mt-4 flex flex-wrap gap-3 text-sm font-semibold">
                        <a className="border border-white/40 px-4 py-2 transition hover:bg-white hover:text-[#292524] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white" href="https://github.com/yourusername" target="_blank" rel="noreferrer">GitHub</a>
                        <a className="border border-white/40 px-4 py-2 transition hover:bg-white hover:text-[#292524] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white" href="https://yourportfolio.com" target="_blank" rel="noreferrer">Portfolio</a>
                    </nav>
                </header>
                <section className="bg-white p-5 shadow-md shadow-stone-950/10 sm:col-span-2"><h2 className="text-[17px] font-bold text-[#292524]">Profile</h2><p>Marketer who tests ideas and grows what works.</p></section>
                <section className="space-y-3 bg-white p-5 shadow-md shadow-stone-950/10 sm:col-span-2"><h2 className="text-[17px] font-bold text-[#292524]">Experience</h2>
                    <div><b>Digital Marketing Specialist · [Company]</b><p>2023 – Present. Ran paid and organic campaigns.</p></div>
                    <div><b>Social Media Executive · [Company]</b><p>2021 – 2023. Planned content and grew engagement.</p></div>
                </section>
                <section className="bg-white p-5 shadow-md shadow-stone-950/10"><h2 className="text-[17px] font-bold text-[#292524]">Skills</h2><p>SEO<br />Google Ads<br />Meta Ads<br />Analytics</p></section>
                <section className="bg-white p-5 shadow-md shadow-stone-950/10"><h2 className="text-[17px] font-bold text-[#292524]">Education</h2><p><b>BBA in Marketing</b><br />[University Name]<br />2017 – 2021</p></section>
            </div>
        </>
    )
}

export default CV32
