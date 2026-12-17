import React, { useRef } from 'react'
import useCvData from '../Hooks/useCvData'
import html2canvas from 'html2canvas-pro'
import jsPDF from 'jspdf'
function CV38() {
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
      <div ref={cvRef} className="mx-auto my-4 min-h-[80vh] w-[calc(100%-1rem)] max-w-[794px] space-y-[clamp(16px,3vw,24px)] bg-white p-[clamp(20px,7vw,56px)] font-['IBM_Plex_Mono'] text-[clamp(9px,1.2vw,12.5px)] leading-relaxed text-[#1f2328] shadow-[0_20px_50px_-18px_rgba(5,80,174,0.3)] sm:w-[calc(100%-2rem)] lg:mt-20">
        <header className="border border-[#0550ae] p-[clamp(16px,3vw,24px)]"><h1 className="text-[clamp(28px,4vw,36px)] font-bold text-[#0550ae]">{data.Name}</h1><p>{data.Jobtitle}</p><p className="break-all">{data.Email}</p>
          <nav aria-label="Professional links" className="mt-4 flex flex-wrap gap-3 text-sm font-semibold">
            <a className="border border-[#0550ae] px-4 py-2 text-[#0550ae] transition hover:bg-[#0550ae] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0550ae]" href={data.Github} target="_blank" rel="noreferrer">GitHub</a>
            <a className="border border-[#0550ae] px-4 py-2 text-[#0550ae] transition hover:bg-[#0550ae] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0550ae]" href={data.Project} target="_blank" rel="noreferrer">Portfolio</a>
          </nav>
        </header>
        <section><h2 className="text-base font-bold text-[#0550ae]">// about</h2><p>{data.Profile}</p></section>
        <section><h2 className="text-base font-bold text-[#0550ae]">// stack</h2><p>{data.Skills}</p></section>
        <section className="space-y-3"><h2 className="text-base font-bold text-[#0550ae]">// experience</h2>
          <div><b>{data.Job} @ {data.Company}</b><p>{data.Period}</p><p>{data.Description}</p></div>
        </section>
        <section><h2 className="text-base font-bold text-[#0550ae]">// education</h2><p>{data.Degree}, {data.School}, {data.ScPeriod}</p></section>
      </div>
      <div className='py-2 px-7.5 bg-blue-500 text-white fixed top-5 right-10 rounded-lg' onClick={downloadPDF}>
        <button>Download as PDF</button>
      </div>
    </>
  )
}

export default CV38
