import React, { useRef } from 'react'
import useCvData from '../Hooks/useCvData'
import html2canvas from 'html2canvas-pro'
import jsPDF from 'jspdf'
function CV35() {
    const data = useCvData()
    const cvRef = useRef()

    const downloadPDF = async () => {
        const element = cvRef.current;

        const canvas = await html2canvas(element, {
            scale: 2,
            useCORS: true,
            backgroundColor: '#ffffff',
        });

        const imgData = canvas.toDataURL('image/jpeg', 1);

        const pdf = new jsPDF({
            orientation: 'portrait',
            unit: 'mm',
            format: 'a4',
        });

        const pdfWidth = pdf.internal.pageSize.getWidth();
        const pdfHeight = pdf.internal.pageSize.getHeight();

        const imgWidth = pdfWidth;
        const imgHeight = (canvas.height * imgWidth) / canvas.width;

        pdf.addImage(imgData, 'JPEG', 0, 0, imgWidth, imgHeight);

        pdf.save('My_CV.pdf');
    };
    return (
        <>
            <div ref={cvRef} className="mx-auto my-4 flex min-h-[80vh] w-[calc(100%-1rem)] max-w-[794px] bg-white font-['Inter'] text-[clamp(9px,1.2vw,13px)] leading-relaxed text-zinc-800 shadow-[0_20px_50px_-18px_rgba(88,28,135,0.35)] sm:w-[calc(100%-2rem)] lg:mt-20">
                <div className="flex w-[clamp(44px,11vw,88px)] shrink-0 items-center justify-center bg-[#581c87] text-white"><p className="rotate-180 font-['Josefin_Sans'] text-[clamp(18px,4vw,34px)] whitespace-nowrap [writing-mode:vertical-rl]">Curriculum Vitae</p></div>
                <main className="min-w-0 flex-1 space-y-[clamp(16px,3vw,24px)] px-[clamp(16px,6vw,52px)] py-[clamp(24px,6vw,56px)]">
                    <header><h1 className="font-['Josefin_Sans'] text-[clamp(30px,5vw,44px)] leading-tight font-bold text-[#581c87]">{data.Name}</h1><p className="text-[clamp(11px,1.25vw,16px)]">{data.Jobtitle}</p><p className="break-all">{data.Email} · {data.Phone}</p>
                        <nav aria-label="Professional links" className="mt-4 flex flex-wrap gap-3 text-sm font-semibold">
                            <a className="border border-[#581c87] px-4 py-2 text-[#581c87] transition hover:bg-[#581c87] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#581c87]" href={data.Github} target="_blank" rel="noreferrer">GitHub</a>
                            <a className="border border-[#581c87] px-4 py-2 text-[#581c87] transition hover:bg-[#581c87] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#581c87]" href={data.Project}target="_blank" rel="noreferrer">Portfolio</a>
                        </nav>
                    </header>
                    <section><h2 className="text-[19px] font-bold text-[#581c87]">Objective</h2><p>{data.Profile}</p></section>
                    <section className="space-y-3"><h2 className="text-[19px] font-bold text-[#581c87]">Experience</h2>
                        <div><b>{data.Job}, {data.Company}</b><p>{data.Period}</p><p>{data.Description}</p></div>
                    </section>
                    <section><h2 className="text-[19px] font-bold text-[#581c87]">Education</h2><p><b>{data.Degree}</b> · {data.School} · {data.ScPeriod}</p></section>
                    <section><h2 className="text-[19px] font-bold text-[#581c87]">Skills</h2><p>{data.Skills}</p></section>
                </main>
            </div>
            <div className='py-2 px-7.5 bg-blue-500 text-white fixed top-5 right-10 rounded-lg' onClick={downloadPDF}>
                <button>Download as PDF</button>
            </div>
        </>
    )
}

export default CV35
