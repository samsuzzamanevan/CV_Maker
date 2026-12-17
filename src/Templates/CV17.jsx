import React, { useRef } from 'react'
import useCvData from '../Hooks/useCvData'
import html2canvas from 'html2canvas-pro'
import jsPDF from 'jspdf'
function CV17() {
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
            <div ref={cvRef} className="mx-auto my-4 flex min-h-[80vh] w-[calc(100%-1rem)] max-w-[794px] flex-col bg-white font-[poppins] text-[clamp(9px,1.2vw,13px)] leading-relaxed text-zinc-800 shadow-[0_0_15px_rgba(0,0,0,0.2)] sm:w-[calc(100%-2rem)] sm:mt-8 sm:flex-row lg:mt-20">
                <main className="w-full flex-1 space-y-[clamp(12px,2vw,24px)] py-[clamp(24px,6vw,56px)] pr-[clamp(12px,3vw,36px)] pl-[clamp(14px,4vw,48px)] sm:w-[66%]">
                    <header><h1 className="font-[poppins] text-[clamp(28px,5vw,42px)] leading-tight font-bold text-[#3730a3]">{data.Name}</h1><p className="text-[clamp(10px,1.25vw,16px)]">{data.Jobtitle}</p></header>
                    <section><h2 className="text-lg font-bold text-[#3730a3]">About</h2><p>{data.Profile}</p></section>
                    <section className="space-y-[clamp(8px,1.5vw,16px)]"><h2 className="text-[clamp(12px,1.5vw,18px)] font-bold text-[#3730a3]">Work</h2>
                        <div><b>{data.Job} · {data.Company}</b><p className="text-zinc-500">{data.Period}</p><p>{data.Description}</p></div>
                    </section>
                    <section><h2 className="text-[clamp(12px,1.5vw,18px)] font-bold text-[#3730a3]">Projects</h2><p><b>Inventory API</b> – REST service.</p><p><b>Chat app</b> – real-time messaging.</p></section>
                </main>
                <aside className="w-full shrink-0 space-y-[clamp(12px,2vw,24px)] bg-[#eef2ff] px-[clamp(10px,2vw,24px)] py-[clamp(24px,6vw,56px)] sm:w-[34%]">
                    <div><h2 className="font-bold text-[#3730a3]">Contact</h2><p className="break-all">{data.Email}<br />{data.Phone}<br />{data.Address}<br />{data.Github} <br /> {data.Project }</p></div>
                    <div><h2 className="font-bold text-[#3730a3]">Skills</h2><p>{data.Skills}</p></div>
                    <div><h2 className="font-bold text-[#3730a3]">Education</h2><p><b>{data.Degree}</b><br />{data.School}<br />{data.ScPeriod}</p></div>
                </aside>
            </div>
            <div className='py-2 px-7.5 bg-blue-500 text-white fixed top-5 right-10 rounded-lg' onClick={downloadPDF}>
                <button>Download as PDF</button>
            </div>
        </>
    )
}

export default CV17
