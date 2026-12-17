import React, { useRef } from 'react'
import useCvData from '../Hooks/useCvData'
import html2canvas from 'html2canvas-pro'
import jsPDF from 'jspdf'
function CV12() {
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
            <div ref={cvRef} className="mx-auto my-4 min-h-[80vh] w-[calc(100%-1rem)] max-w-198.5 space-y-[clamp(16px,3vw,24px)] bg-white px-[clamp(20px,7vw,72px)] py-[clamp(24px,6vw,64px)] font-[poppins] text-[clamp(9px,1.2vw,13px)] leading-relaxed text-zinc-800 shadow-[0_0_15px_rgba(0,0,0,0.2)] sm:w-[calc(100%-2rem)] sm:mt-8 lg:mt-20">
                <header className="border-b-[3px] border-double border-[#064e3b] pb-4 text-center">
                    <h1 className="text-[clamp(26px,5vw,38px)] leading-tight font-bold text-[#064e3b]">{data.Name}</h1><p>{data.Address} · {data.Phone} · {data.Email}</p>
                    <p className="break-all"><a className="underline underline-offset-2 transition-opacity hover:opacity-70" href={data.Github?.startsWith('http') ? data.Github : `https://${data.Github}`} target="_blank" rel="noreferrer">GitHub: {data.Github}</a></p>
                    <p className="break-all"><a className="underline underline-offset-2 transition-opacity hover:opacity-70" href={data.Project} target="_blank" rel="noreferrer">Portfolio:{data.Project}</a></p>
                </header>
                <section className="text-center"><h2 className="text-[17px] font-bold text-[#064e3b]">Summary</h2><p>{data.Profile}</p></section>
                <section className="space-y-[clamp(6px,1vw,12px)]"><h2 className="text-center text-[clamp(12px,1.5vw,17px)] font-bold text-[#064e3b]">Experience</h2>
                    <div><div className="flex justify-between"><b>{data.Job}, {data.Company}</b><span>{data.Period}</span></div><p>{data.Description}</p></div>
                </section>
                <section><h2 className="text-center text-[clamp(12px,1.5vw,17px)] font-bold text-[#064e3b]">Education</h2><div className="flex justify-between gap-2"><b>{data.Degree}, {data.School}</b><span className="shrink-0">{data.ScPeriod}</span></div></section>
                <section className="text-center"><h2 className="text-[clamp(12px,1.5vw,17px)] font-bold text-[#064e3b]">Skills</h2><p>{data.Skills}</p></section>
            </div>
            <div className='py-2 px-7.5 bg-blue-500 text-white fixed top-5 right-10 rounded-lg' onClick={downloadPDF}>
                <button>Download as PDF</button>
            </div>
        </>
    )
}

export default CV12
