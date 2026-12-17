import React, { useRef } from 'react'
import useCvData from '../Hooks/useCvData'
import html2canvas from 'html2canvas-pro'
import jsPDF from 'jspdf'
function CV29() {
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
       <div ref={cvRef} className="mx-auto my-4 grid min-h-[80vh] w-[calc(100%-1rem)] max-w-[794px] grid-cols-1 content-start gap-[clamp(8px,1.5vw,16px)] bg-[#e8eefc] p-[clamp(16px,4vw,36px)] font-[poppins] text-[clamp(9px,1.2vw,13px)] leading-relaxed text-zinc-800 shadow-[0_0_15px_rgba(0,0,0,0.2)] sm:w-[calc(100%-2rem)] sm:mt-8 sm:grid-cols-2 lg:mt-20">
      <header className="col-span-2 rounded-2xl bg-[#537df1] p-[clamp(16px,4vw,32px)] text-white"><h1 className="font-[poppins] text-[clamp(26px,5vw,38px)] leading-tight font-extrabold">{data.Name}</h1><p className="text-[clamp(10px,1.25vw,16px)]">{data.Jobtitle} · {data.Email}</p><p className="break-all">{data.Github} <br />{data.Project}</p></header>
      <section className="col-span-2 rounded-2xl bg-white p-[clamp(12px,2.5vw,20px)]"><h2 className="text-[clamp(12px,1.5vw,17px)] font-bold text-[#1d4ed8]">Profile</h2><p>{data.Profile}</p></section>
      <section className="col-span-2 space-y-[clamp(6px,1vw,12px)] rounded-2xl bg-white p-[clamp(12px,2.5vw,20px)]"><h2 className="text-[clamp(12px,1.5vw,17px)] font-bold text-[#1d4ed8]">Experience</h2>
        <div><b>{data.Job} · {data.Company}</b><p>{data.Period}. {data.Description}</p></div>
      </section>
      <section className="rounded-2xl bg-white p-[clamp(12px,2.5vw,20px)]"><h2 className="text-[clamp(12px,1.5vw,17px)] font-bold text-[#1d4ed8]">Skills</h2><p>{data.Skills}</p></section>
      <section className="rounded-2xl bg-white p-[clamp(12px,2.5vw,20px)]"><h2 className="text-[clamp(12px,1.5vw,17px)] font-bold text-[#1d4ed8]">Education</h2><p><b>{data.Degree}</b><br />{data.School}<br />{data.ScPeriod}</p></section>
    </div>
    <div className='py-2 px-7.5 bg-blue-500 text-white fixed top-5 right-10 rounded-lg' onClick={downloadPDF}>
        <button>Download as PDF</button>
      </div>
    </>
  )
}

export default CV29
