import React, { useRef } from 'react'
import useCvData from '../Hooks/useCvData'
import html2canvas from 'html2canvas-pro'
import jsPDF from 'jspdf'

function CV1() {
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
      <div ref={cvRef} className="mx-auto my-4 flex min-h-[80vh] w-[calc(100%-1rem)] max-w-[794px] bg-white font-['Inter'] text-[clamp(8px,1.05vw,13px)] leading-relaxed text-zinc-800 shadow-[0_0_15px_rgba(0,0,0,0.2)] sm:w-[calc(100%-2rem)] lg:mt-20">
        <aside className="w-[34%] shrink-0 space-y-[clamp(12px,2vw,28px)] bg-[#1e3a5f] px-[clamp(10px,2vw,28px)] py-[clamp(18px,4vw,48px)] text-white">
          <div className="flex size-[clamp(48px,8vw,96px)] items-center justify-center rounded-full border-2 border-white text-[clamp(18px,2.5vw,30px)] font-bold">{data.Name.split(' ').map((word) => word[0]).join('').slice(0, 2).toUpperCase()}</div>
          <div><h3 className="font-bold">Contact</h3><p>{data.Phone}<br />{data.Email}<br />{data.Address}<br />{data.Github}</p></div>
          <div><h3 className="font-bold">Skills</h3><p>{data.Skills}</p></div>
          <div><h3 className="font-bold">Languages</h3><p>{data.Languages}</p></div>
        </aside>
        <main className="min-w-0 flex-1 space-y-[clamp(12px,2vw,24px)] px-[clamp(12px,3vw,40px)] py-[clamp(18px,4vw,48px)]">
          <header><h1 className="text-[clamp(24px,4vw,40px)] leading-tight font-bold text-[#1e3a5f]">{data.Name}</h1><p className="text-[clamp(10px,1.25vw,16px)]">{data.Jobtitle}</p></header>
          <section><h2 className="text-[clamp(12px,1.5vw,18px)] font-bold text-[#1e3a5f]">Profile</h2><p>{data.Profile}</p></section>
          <section className="space-y-[clamp(6px,1vw,12px)]"><h2 className="text-[clamp(12px,1.5vw,18px)] font-bold text-[#1e3a5f]">Experience</h2>
            <div><b>{data.Job} · {data.Company}</b><p className="text-zinc-500">{data.Period}</p><p>{data.Description}</p></div>
          </section>
          <section><h2 className="text-lg font-bold text-[#1e3a5f]">Education</h2><b>{data.Degree}</b><p>{data.School} · {data.ScPeriod}</p></section>
        </main>
      </div>
      
      <div className='py-2 px-7.5 bg-blue-500 text-white fixed top-5 right-10 rounded-lg' onClick={downloadPDF}>
        <button>Download as PDF</button>
      </div>

    </>
  )
}

export default CV1
