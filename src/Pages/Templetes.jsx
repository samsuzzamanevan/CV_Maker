import React from 'react'
import image1 from '../assets/CV1.png'
import image2 from '../assets/CV2.png'
import image3 from '../assets/CV3.png'
import image4 from '../assets/CV4.png'
import image5 from '../assets/CV5.png'
import image6 from '../assets/CV6.png'
import image7 from '../assets/CV7.png'
import image8 from '../assets/CV8.png'
import image9 from '../assets/CV9.png'
import image10 from '../assets/CV10.png'
import image11 from '../assets/CV11.png'
import image12 from '../assets/CV12.png'
import image13 from '../assets/CV13.png'
import image14 from '../assets/CV14.png'
import image15 from '../assets/CV15.png'
import image16 from '../assets/CV16.png'
import image17 from '../assets/CV17.png'
import image18 from '../assets/CV18.png'
import image19 from '../assets/CV19.png'
import image20 from '../assets/CV20.png'
import image21 from '../assets/CV21.png'
import image22 from '../assets/CV22.png'
import image23 from '../assets/CV23.png'
import image24 from '../assets/CV24.png'
import image25 from '../assets/CV25.png'
import image26 from '../assets/CV26.png'
import image27 from '../assets/CV27.png'
import image28 from '../assets/CV28.png'
import image29 from '../assets/CV29.png'
import image30 from '../assets/CV30.png'
import image31 from '../assets/CV31.png'
import image32 from '../assets/CV32.png'
import image33 from '../assets/CV33.png'
import image34 from '../assets/CV34.png'
import image35 from '../assets/CV35.png'
import image36 from '../assets/CV36.png'
import image37 from '../assets/CV37.png'
import image38 from '../assets/CV38.png'
import image39 from '../assets/CV39.png'
import image40 from '../assets/CV40.png'
import { useNavigate } from 'react-router-dom'


function Templetes() {

    let images = [image1,image2,image3,image4,image5,image6,image7,image8,image9,image10,image11,image12,image13,image14,image15,image16,image17,image18,image19,image20,image21,image22,image23,image24,image25,image26,image27,image28,image29,image30,image31,image32,image33,image34,image35,image36,image37,image38,image39,image40]
    const navigate = useNavigate()

  return (
    <>
       <div className="min-h-screen bg-zinc-50 px-4 pt-6 pb-24">
        <div className="mx-auto max-w-6xl">

          <header className="mx-auto max-w-2xl py-12 text-center">
            <p className="text-sm font-semibold tracking-widest text-indigo-700 uppercase">CV Builder</p>
            <h1 className="mt-3 text-4xl font-bold tracking-tight text-zinc-900 md:text-5xl">Templetes</h1>
            <p className="mt-4 text-base leading-relaxed text-zinc-600">
              Choose a layout you like. You can fill in your details on the next page.
            </p>
            <p className="mt-2 text-sm text-zinc-500">{images.length} templates</p>
          </header>

          <div className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
            {
              images.map((item, index) => {
                return (
                  <button
                    type="button"
                    key={index}
                    onClick={() => navigate(`/CV${index + 1}`)}
                    className="group flex cursor-pointer flex-col gap-3 text-left focus-visible:outline-none"
                  >
                    <div className="relative aspect-[210/297] w-full overflow-hidden rounded-lg bg-white shadow-md ring-1 ring-zinc-200 transition duration-300 group-hover:-translate-y-1.5 group-hover:shadow-xl group-focus-visible:ring-2 group-focus-visible:ring-indigo-700">
                      <img
                        src={item}
                        alt={`CV template ${index + 1}`}
                        className="h-full w-full object-cover object-top"
                      />
                      <div className="absolute inset-0 flex items-end justify-center bg-gradient-to-t from-zinc-900/70 via-transparent to-transparent pb-4 opacity-0 transition duration-300 group-hover:opacity-100 group-focus-visible:opacity-100">
                        <span className="rounded-md bg-white px-4 py-2 text-sm font-semibold text-zinc-900">
                          Use this template
                        </span>
                      </div>
                    </div>
                    <p className="text-sm font-medium text-zinc-700">
                      Template {String(index + 1).padStart(2, '0')}
                    </p>
                  </button>
                )
              })
            }
          </div>

        </div>
      </div>
    </>
  )
}

export default Templetes
