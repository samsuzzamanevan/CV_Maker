import React, { useRef } from 'react'
import useCvData from '../Hooks/useCvData'
import html2canvas from 'html2canvas-pro'
import jsPDF from 'jspdf'
function CV13() {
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
            <div ref={cvRef} className="mx-auto my-4 min-h-[80vh] w-[calc(100%-1rem)] max-w-198.5 bg-white px-[clamp(20px,7vw,56px)] py-[clamp(24px,6vw,60px)] font-[poppins] text-[clamp(9px,1.2vw,13px)] leading-relaxed text-zinc-800 shadow-[0_0_15px_rgba(0,0,0,0.2)] sm:w-[calc(100%-2rem)] sm:mt-8 lg:mt-20">
                <h1 className="font-[poppins] text-[clamp(28px,5vw,40px)] leading-tight font-extrabold text-[#1d4ed8]">{data.Name}</h1>
                <p className="mb-[clamp(20px,3vw,32px)] text-[clamp(10px,1.25vw,16px)]">{data.Jobtitle} · {data.Email} · {data.Phone}</p>
                <p className="break-all"><a className="underline underline-offset-2 transition-opacity hover:opacity-70" href={data.Github?.startsWith('http') ? data.Github : `https://${data.Github}`} target="_blank" rel="noreferrer">GitHub: {data.Github}</a></p>
                <p className="mb-[clamp(20px,3vw,32px)] break-all"><a className="underline underline-offset-2 transition-opacity hover:opacity-70" href={data.Project} target="_blank" rel="noreferrer">Portfolio: {data.Project}</a></p>
                <div className="grid grid-cols-1 gap-[clamp(12px,3vw,24px)] border-t-2 border-[#1d4ed8] pt-[clamp(18px,3vw,28px)] sm:grid-cols-[clamp(80px,19vw,150px)_1fr]">
                    <h2 className="font-bold text-[#1d4ed8]">Profile</h2><p>{data.Profile}</p>
                    <h2 className="font-bold text-[#1d4ed8]">{data.Period}</h2><div><b>{data.Job}, {data.Company}</b><p>{data.Description}</p></div>
                    <h2 className="font-bold text-[#1d4ed8]">{data.ScPeriod}</h2><div><b>{data.Degree}</b><p>{data.School}</p></div>
                    <h2 className="font-bold text-[#1d4ed8]">Skills</h2><p>{data.Skills}</p>
                    <h2 className="font-bold text-[#1d4ed8]">Languages</h2><p>{data.Languages}</p>
                </div>
            </div>
            <div className='py-2 px-7.5 bg-blue-500 text-white fixed top-5 right-10 rounded-lg' onClick={downloadPDF}>
                <button>Download as PDF</button>
            </div>
        </>
    )
}

export default CV13
