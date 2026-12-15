import React from 'react'

function CV15() {
    return (
        <>
            <div className="mx-auto my-4 min-h-[80vh] w-[calc(100%-1rem)] max-w-[794px] bg-[#f5fbfa] px-[clamp(20px,7vw,56px)] py-[clamp(24px,6vw,60px)] font-[poppins] text-[clamp(9px,1.2vw,13px)] leading-relaxed text-zinc-800 shadow-[0_0_15px_rgba(0,0,0,0.2)] sm:w-[calc(100%-2rem)] sm:mt-8 lg:mt-20">
                <h1 className="font-[poppins] text-[clamp(28px,5vw,40px)] leading-tight font-bold text-[#115e59]">Your Name</h1>
                <p className="mb-[clamp(20px,3vw,32px)] text-[clamp(10px,1.25vw,16px)]">Data Analyst · you@example.com · +880 1XXX-XXXXXX</p>
                <p className="break-all"><a className="underline underline-offset-2 transition-opacity hover:opacity-70" href="https://github.com/yourusername" target="_blank" rel="noreferrer">GitHub: github.com/yourusername</a></p>
                <p className="mb-[clamp(20px,3vw,32px)] break-all"><a className="underline underline-offset-2 transition-opacity hover:opacity-70" href="https://yourportfolio.com" target="_blank" rel="noreferrer">Portfolio: yourwebsite.com</a></p>
                <div className="grid grid-cols-1 gap-[clamp(12px,3vw,24px)] border-t-2 border-[#115e59] pt-[clamp(18px,3vw,28px)] sm:grid-cols-[clamp(80px,19vw,150px)_1fr]">
                    <h2 className="font-bold text-[#115e59]">Profile</h2><p>Analyst who turns messy data into reports teams can act on.</p>
                    <h2 className="font-bold text-[#115e59]">2023 – Present</h2><div><b>Data Analyst, [Company]</b><p>Built dashboards and automated reporting.</p></div>
                    <h2 className="font-bold text-[#115e59]">2021 – 2023</h2><div><b>Reporting Associate, [Company]</b><p>Cleaned sales data and wrote SQL queries.</p></div>
                    <h2 className="font-bold text-[#115e59]">2017 – 2021</h2><div><b>BSc in Statistics</b><p>[University Name]</p></div>
                    <h2 className="font-bold text-[#115e59]">Skills</h2><p>SQL, Python, Excel, Power BI, statistics</p>
                    <h2 className="font-bold text-[#115e59]">Languages</h2><p>Bangla, English</p>
                </div>
            </div>
        </>
    )
}

export default CV15
