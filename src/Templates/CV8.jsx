import React, { useRef } from 'react'
import useCvData from '../Hooks/useCvData'
import html2canvas from 'html2canvas-pro'
import jsPDF from 'jspdf'
function CV8() {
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
      <div ref={cvRef} className="mx-auto my-4 min-h-[80vh] w-[calc(100%-1rem)] max-w-[794px] bg-white font-[poppins] text-[clamp(8px,1.05vw,13px)] leading-relaxed text-zinc-800 shadow-[0_0_15px_rgba(0,0,0,0.2)] sm:w-[calc(100%-2rem)] sm:mt-8 lg:mt-20">
        <header className="bg-[#111827] px-[clamp(20px,7vw,56px)] pt-[clamp(24px,6vw,48px)] pb-[clamp(20px,5vw,40px)] text-white">
          <h1 className="text-[clamp(28px,5vw,44px)] leading-tight font-bold">{data.Name}</h1><p className="text-[clamp(11px,1.5vw,17px)]">{data.Jobtitle}</p>
          <p className="mt-2">{data.Email} · {data.Phone} · {data.Address}</p>
          <p className="mt-2 break-all"><a className="underline underline-offset-2 transition-opacity hover:opacity-70" href={data.Github?.startsWith('http') ? data.Github : `https://${data.Github}`} target="_blank" rel="noreferrer">GitHub: {data.Github}</a></p>
          <p className="mt-2 break-all"><a className="underline underline-offset-2 transition-opacity hover:opacity-70" href={data.Project} target="_blank" rel="noreferrer">Portfolio: {data.Project}</a></p>
        </header>
        <main className="space-y-[clamp(16px,3vw,28px)] px-[clamp(20px,7vw,56px)] py-[clamp(18px,4vw,36px)]">
          <p className="text-[clamp(10px,1.2vw,15px)]">{data.Profile}</p>
          <section className="space-y-[clamp(6px,1vw,12px)]"><h2 className="border-b-2 border-[#111827] pb-1 text-[clamp(13px,1.6vw,19px)] font-bold text-[#111827]">Experience</h2>
            <div><b>{data.Job} · {data.Company}</b><p className="text-zinc-500">{data.Period}</p><p>{data.Description}</p></div>
          </section>
          <div className="grid grid-cols-1 gap-[clamp(12px,3vw,32px)] sm:grid-cols-2">
            <section><h2 className="mb-2 border-b-2 border-[#111827] pb-1 text-[clamp(13px,1.6vw,19px)] font-bold text-[#111827]">Education</h2><b>{data.Degree}</b><p>{data.School}<br />{data.ScPeriod}</p></section>
            <section><h2 className="mb-2 border-b-2 border-[#111827] pb-1 text-[clamp(13px,1.6vw,19px)] font-bold text-[#111827]">Skills</h2><p>{data.Skills}</p></section>
          </div>
        </main>
      </div>
      <div className='py-2 px-7.5 bg-blue-500 text-white fixed top-5 right-10 rounded-lg' onClick={downloadPDF}>
        <button>Download as PDF</button>
      </div>
    </>
  )
}

export default CV8
