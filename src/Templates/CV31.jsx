import React, { useRef } from 'react'
import useCvData from '../Hooks/useCvData'
import html2canvas from 'html2canvas-pro'
import jsPDF from 'jspdf'
function CV31() {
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
            <div ref={cvRef} className="mx-auto my-4 min-h-[80vh] w-[calc(100%-1rem)] max-w-[794px] space-y-[clamp(20px,4vw,36px)] bg-[#fdeaee] p-4 font-['Inter'] text-[13px] leading-relaxed text-zinc-800 shadow-[0_20px_50px_-18px_rgba(76,29,149,0.35)] sm:grid-cols-2 sm:p-7 lg:p-9">
                <header className="rounded-3xl bg-[#be123c] p-6 text-white shadow-lg shadow-[#be123c]/20 sm:col-span-2 sm:p-8">
                    <h1 className="font-['Plus_Jakarta_Sans'] text-[32px] leading-tight font-extrabold sm:text-[38px]">{data.Name}</h1>
                    <p className="mt-2 text-base">{data.Jobtitle} · {data.Email}</p>
                    <nav aria-label="Professional links" className="mt-4 flex flex-wrap gap-3 text-sm font-semibold">
                        <a className="rounded-full bg-white/15 px-4 py-2 transition hover:bg-white/25 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white" href={data.Github} target="_blank" rel="noreferrer">GitHub</a>
                        <a className="rounded-full bg-white/15 px-4 py-2 transition hover:bg-white/25 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white" href={data.Project} target="_blank" rel="noreferrer">Portfolio</a>
                    </nav>
                </header>
                <section className="rounded-3xl bg-white p-5 shadow-md shadow-rose-950/10 sm:col-span-2"><h2 className="text-[17px] font-bold text-[#be123c]">Profile</h2><p>{data.Profile}</p></section>
                <section className="space-y-3 rounded-3xl bg-white p-5 shadow-md shadow-rose-950/10 sm:col-span-2"><h2 className="text-[17px] font-bold text-[#be123c]">Experience</h2>
                    <div><b>{data.Job} · {data.Company}</b><p>{data.Period}. {data.Description}</p></div>
                </section>
                <section className="rounded-3xl bg-white p-5 shadow-md shadow-rose-950/10"><h2 className="text-[17px] font-bold text-[#be123c]">Skills</h2><p>{data.Skills}</p></section>
                <section className="rounded-3xl bg-white p-5 shadow-md shadow-rose-950/10"><h2 className="text-[17px] font-bold text-[#be123c]">Education</h2><p><b>{data.Degree}</b><br />{data.School}<br />{data.ScPeriod}</p></section>
            </div>
            <div className='py-2 px-7.5 bg-blue-500 text-white fixed top-5 right-10 rounded-lg' onClick={downloadPDF}>
                <button>Download as PDF</button>
            </div>
        </>
    )
}

export default CV31
