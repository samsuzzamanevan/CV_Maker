import React, { useRef } from 'react'
import useCvData from '../Hooks/useCvData'
import html2canvas from 'html2canvas-pro'
import jsPDF from 'jspdf'
function CV22() {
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
      <div ref={cvRef} className="mx-auto my-4 min-h-[80vh] w-[calc(100%-1rem)] max-w-[794px] space-y-[clamp(16px,3vw,28px)] border-t-[clamp(8px,1.5vw,14px)] border-[#b91c1c] bg-white p-[clamp(20px,7vw,56px)] font-[poppins] text-[clamp(9px,1.2vw,13px)] leading-relaxed text-zinc-800 shadow-[0_0_15px_rgba(0,0,0,0.2)] sm:w-[calc(100%-2rem)] sm:mt-8 lg:mt-20">
        <header className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div><h1 className="font-[poppins] text-[clamp(28px,5vw,42px)] leading-tight font-bold text-[#b91c1c]">{data.Name}</h1><p className="text-[clamp(10px,1.25vw,16px)]">{data.Jobtitle}</p></div>
          <p className="break-all text-right">{data.Email}<br />{data.Phone}<br />{data.Address}<br />{data.Github} <br />{data.Project}</p>
        </header>
        <p>{data.Profile}</p>
        <h2 className="text-[clamp(13px,1.6vw,19px)] font-bold text-[#b91c1c]">Career timeline</h2>
        <ol className="space-y-[clamp(12px,2vw,24px)] border-l-[3px] border-[#b91c1c] pl-[clamp(16px,3vw,28px)]">
          <li><p className="font-bold text-[#b91c1c]">{data.Period}</p><b>{data.Job}, {data.Company}</b><p>{data.Description}</p></li>
          <li><p className="font-bold text-[#b91c1c]">{data.ScPeriod}</p><b>{data.Degree}, {data.School}</b></li>
        </ol>
        <section><h2 className="text-[clamp(13px,1.6vw,19px)] font-bold text-[#b91c1c]">Skills</h2><p>{data.Skills} </p></section>
      </div>
      <div className='py-2 px-7.5 bg-blue-500 text-white fixed top-5 right-10 rounded-lg' onClick={downloadPDF}>
        <button>Download as PDF</button>
      </div>
    </>
  )
}

export default CV22
