import React from 'react'

function CV35() {
    return (
        <>
            <div className="mx-auto my-4 flex min-h-[80vh] w-[calc(100%-1rem)] max-w-[794px] bg-white font-['Inter'] text-[clamp(9px,1.2vw,13px)] leading-relaxed text-zinc-800 shadow-[0_20px_50px_-18px_rgba(88,28,135,0.35)] sm:w-[calc(100%-2rem)] lg:mt-20">
                <div className="flex w-[clamp(44px,11vw,88px)] shrink-0 items-center justify-center bg-[#581c87] text-white"><p className="rotate-180 font-['Josefin_Sans'] text-[clamp(18px,4vw,34px)] whitespace-nowrap [writing-mode:vertical-rl]">Curriculum Vitae</p></div>
                <main className="min-w-0 flex-1 space-y-[clamp(16px,3vw,24px)] px-[clamp(16px,6vw,52px)] py-[clamp(24px,6vw,56px)]">
                    <header><h1 className="font-['Josefin_Sans'] text-[clamp(30px,5vw,44px)] leading-tight font-bold text-[#581c87]">Your Name</h1><p className="text-[clamp(11px,1.25vw,16px)]">Accounts Officer</p><p className="break-all">you@example.com · +880 1XXX-XXXXXX</p>
                        <nav aria-label="Professional links" className="mt-4 flex flex-wrap gap-3 text-sm font-semibold">
                            <a className="border border-[#581c87] px-4 py-2 text-[#581c87] transition hover:bg-[#581c87] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#581c87]" href="https://github.com/yourusername" target="_blank" rel="noreferrer">GitHub</a>
                            <a className="border border-[#581c87] px-4 py-2 text-[#581c87] transition hover:bg-[#581c87] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#581c87]" href="https://yourportfolio.com" target="_blank" rel="noreferrer">Portfolio</a>
                        </nav>
                    </header>
                    <section><h2 className="text-[19px] font-bold text-[#581c87]">Objective</h2><p>To contribute accurate bookkeeping and timely reporting.</p></section>
                    <section className="space-y-3"><h2 className="text-[19px] font-bold text-[#581c87]">Experience</h2>
                        <div><b>Accounts Officer, [Company]</b><p>2023 – Present</p><p>Handled payables, reconciliations and closing.</p></div>
                        <div><b>Junior Accountant, [Company]</b><p>2021 – 2023</p><p>Maintained ledgers and supported audits.</p></div>
                    </section>
                    <section><h2 className="text-[19px] font-bold text-[#581c87]">Education</h2><p><b>BBA in Accounting</b> · [University Name] · 2020</p></section>
                    <section><h2 className="text-[19px] font-bold text-[#581c87]">Skills</h2><p>Bookkeeping, VAT basics, Tally, Excel</p></section>
                </main>
            </div>
        </>
    )
}

export default CV35
