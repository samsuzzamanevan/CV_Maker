import { useState } from 'react'
import './index.css'
import CV1 from './Templates/CV1'
import CV2 from './Templates/CV2'
import CV3 from './Templates/CV3'
import CV4 from './Templates/CV4'
import CV5 from './Templates/CV5'
import CV6 from './Templates/CV6'
import CV7 from './Templates/CV7'
import CV8 from './Templates/CV8'
import CV9 from './Templates/CV9'
import CV10 from './Templates/CV10'
import CV11 from './Templates/CV11'
import CV12 from './Templates/CV12'
import CV13 from './Templates/CV13'
import CV14 from './Templates/CV14'
import CV15 from './Templates/CV15'
import CV16 from './Templates/CV16'
import CV17 from './Templates/CV17'
import CV18 from './Templates/CV18'
import CV19 from './Templates/CV19'
import CV20 from './Templates/CV20'
import CV21 from './Templates/CV21'
import CV22 from './Templates/CV22'
import CV23 from './Templates/CV23'
import CV24 from './Templates/CV24'
import CV25 from './Templates/CV25'
import CV26 from './Templates/CV26'
import CV27 from './Templates/CV27'
import CV28 from './Templates/CV28'
import CV29 from './Templates/CV29'
import CV30 from './Templates/CV30'
import CV31 from './Templates/CV31'
import CV32 from './Templates/CV32'
import CV33 from './Templates/CV33'
import CV34 from './Templates/CV34'
import CV35 from './Templates/CV35'
import CV36 from './Templates/CV36'
import CV37 from './Templates/CV37'
import CV38 from './Templates/CV38'
import CV39 from './Templates/CV39'
import CV40 from './Templates/CV40'
import Form from './Pages/Form'
import {
  createRoutesFromElements,
  createBrowserRouter,
  Route,
  RouterProvider,
} from "react-router-dom";
import Preview from './Pages/Preview'
import Templetes from './Pages/Templetes'




function App() {

  const router = createBrowserRouter(
    createRoutesFromElements(
      <Route>
        <Route path="/" element={<Form />} ></Route>
        <Route path="/preview" element={<Preview />} ></Route>
        <Route path="/templetes" element={<Templetes />} ></Route>
        <Route path="/cv1" element={<CV1 />} ></Route>
        <Route path="/cv2" element={<CV2 />} ></Route>
        <Route path="/cv3" element={<CV3 />} ></Route>
        <Route path="/cv4" element={<CV4 />} ></Route>
        <Route path="/cv5" element={<CV5 />} ></Route>
        <Route path="/cv6" element={<CV6 />} ></Route>
        <Route path="/cv7" element={<CV7 />} ></Route>
        <Route path="/cv8" element={<CV8 />} ></Route>
        <Route path="/cv9" element={<CV9 />} ></Route>
        <Route path="/cv10" element={<CV10 />} ></Route>
        <Route path="/cv11" element={<CV11 />} ></Route>
        <Route path="/cv12" element={<CV12 />} ></Route>
        <Route path="/cv13" element={<CV13 />} ></Route>
        <Route path="/cv14" element={<CV14 />} ></Route>
        <Route path="/cv15" element={<CV15 />} ></Route>
        <Route path="/cv16" element={<CV16 />} ></Route>
        <Route path="/cv17" element={<CV17 />} ></Route>
        <Route path="/cv18" element={<CV18 />} ></Route>
        <Route path="/cv19" element={<CV19 />} ></Route>
        <Route path="/cv20" element={<CV20 />} ></Route>
        <Route path="/cv21" element={<CV21 />} ></Route>
        <Route path="/cv22" element={<CV22 />} ></Route>
        <Route path="/cv23" element={<CV23 />} ></Route>
        <Route path="/cv24" element={<CV24 />} ></Route>
        <Route path="/cv25" element={<CV25 />} ></Route>
        <Route path="/cv26" element={<CV26 />} ></Route>
        <Route path="/cv27" element={<CV27 />} ></Route>
        <Route path="/cv28" element={<CV28 />} ></Route>
        <Route path="/cv29" element={<CV29 />} ></Route>
        <Route path="/cv30" element={<CV30 />} ></Route>
        <Route path="/cv31" element={<CV31 />} ></Route>
        <Route path="/cv32" element={<CV32 />} ></Route>
        <Route path="/cv33" element={<CV33 />} ></Route>
        <Route path="/cv34" element={<CV34 />} ></Route>
        <Route path="/cv35" element={<CV35 />} ></Route>
        <Route path="/cv36" element={<CV36 />} ></Route>
        <Route path="/cv37" element={<CV37 />} ></Route>
        <Route path="/cv38" element={<CV38 />} ></Route>
        <Route path="/cv39" element={<CV39 />} ></Route>
        <Route path="/cv40" element={<CV40 />} ></Route>
      </Route>
    )
  );








  return (
    <>

  
      <RouterProvider router={router}/>
  </>
  )
}

export default App
