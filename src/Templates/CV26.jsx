import React from 'react'

function CV26() {
    return (
        <>
            <div className="mx-auto my-4 min-h-[80vh] w-[calc(100%-1rem)] max-w-[794px] space-y-[clamp(20px,4vw,36px)] bg-[#18181b] p-[clamp(20px,7vw,56px)] font-[poppins] text-[clamp(9px,1.2vw,13px)] leading-relaxed text-zinc-100 shadow-[0_0_15px_rgba(0,0,0,0.35)] sm:w-[calc(100%-2rem)] sm:mt-8 lg:mt-20">
                <header><h1 className="font-[poppins] text-[clamp(64px,14vw,128px)] leading-[1.05] text-[#fde047]">Your<br />Name</h1><p className="mt-3 text-[clamp(10px,1.5vw,18px)]">Creative Designer · you@example.com</p><p className="break-all"><a className="underline underline-offset-2 transition-opacity hover:opacity-70" href="https://github.com/yourusername" target="_blank" rel="noreferrer">GitHub: github.com/yourusername</a></p><p className="break-all"><a className="underline underline-offset-2 transition-opacity hover:opacity-70" href="https://yourportfolio.com" target="_blank" rel="noreferrer">Portfolio: yourwebsite.com</a></p></header>
                <div className="grid grid-cols-1 gap-[clamp(16px,4vw,36px)] border-t-4 border-[#fde047] pt-[clamp(18px,3vw,28px)] sm:grid-cols-2">
                    <section className="space-y-[clamp(8px,1.5vw,16px)]"><h2 className="text-[clamp(12px,1.5vw,17px)] font-bold text-[#fde047]">Experience</h2>
                        <div><b>Senior Designer</b><p>[Company] · 2024 – Present</p><p>Led visual direction for campaigns.</p></div>
                        <div><b>Graphic Designer</b><p>[Company] · 2022 – 2024</p><p>Produced brand, print and social assets.</p></div>
                    </section>
                    <div className="space-y-5">
                        <section><h2 className="text-[clamp(12px,1.5vw,17px)] font-bold text-[#fde047]">About</h2><p>I make layouts that are bold and readable.</p></section>
                        <section><h2 className="text-[clamp(12px,1.5vw,17px)] font-bold text-[#fde047]">Education</h2><p>BFA in Graphic Design<br />[University Name]</p></section>
                        <section><h2 className="text-[clamp(12px,1.5vw,17px)] font-bold text-[#fde047]">Tools</h2><p>Illustrator, Photoshop, Figma</p></section>
                    </div>
                </div>
            </div>
        </>
    )
}

export default CV26
