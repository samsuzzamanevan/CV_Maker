import React, { useRef } from 'react'
import useCvData from '../Hooks/useCvData'
import html2canvas from 'html2canvas-pro'
import jsPDF from 'jspdf'
function CV26() {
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
            <div ref={cvRef} className="mx-auto my-4 min-h-[80vh] w-[calc(100%-1rem)] max-w-[794px] space-y-[clamp(20px,4vw,36px)] bg-[#18181b] p-[clamp(20px,7vw,56px)] font-[poppins] text-[clamp(9px,1.2vw,13px)] leading-relaxed text-zinc-100 shadow-[0_0_15px_rgba(0,0,0,0.35)] sm:w-[calc(100%-2rem)] sm:mt-8 lg:mt-20">
                <header><h1 className="font-[poppins] text-[clamp(64px,14vw,128px)] leading-[1.05] text-[#fde047]">{data.Name}</h1><p className="mt-3 text-[clamp(10px,1.5vw,18px)]">{data.Jobtitle} · {data.Email}</p><p className="break-all">{data.Github} <br />{data.Project}</p></header>
                <div className="grid grid-cols-1 gap-[clamp(16px,4vw,36px)] border-t-4 border-[#fde047] pt-[clamp(18px,3vw,28px)] sm:grid-cols-2">
                    <section className="space-y-[clamp(8px,1.5vw,16px)]"><h2 className="text-[clamp(12px,1.5vw,17px)] font-bold text-[#fde047]">Experience</h2>
                        <div><b>{data.Job}</b><p>{data.Company} · {data.Period}</p><p>{data.Description}</p></div>
                    </section>
                    <div className="space-y-5">
                        <section><h2 className="text-[clamp(12px,1.5vw,17px)] font-bold text-[#fde047]">About</h2><p>{data.Profile}</p></section>
                        <section><h2 className="text-[clamp(12px,1.5vw,17px)] font-bold text-[#fde047]">Education</h2><p>{data.Degree}<br />{data.School}</p></section>
                        <section><h2 className="text-[clamp(12px,1.5vw,17px)] font-bold text-[#fde047]">Tools</h2><p>{data.Skills}</p></section>
                    </div>
                </div>
            </div>
            <div className='py-2 px-7.5 bg-blue-500 text-white fixed top-5 right-10 rounded-lg' onClick={downloadPDF}>
                <button>Download as PDF</button>
            </div>
        </>
    )
}

export default CV26
