import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Gallery from '../pages/gallery/Gallery'
import Home from '../pages/home/Home'
import About from '../pages/about/About'
import Speech from '../pages/speech/Speech'
import SpeechDetail from '../pages/speechDetail/SpeechDetail'
import NewPhoto from '../pages/newPhoto/NewPhoto'
import OldPhoto from '../pages/oldPhoto/OldPhoto'

const MyRouter = () => {
  return (
    <Routes>
      <Route path='' element={<Home />} />
      <Route path='/foto' element={<Gallery />} />
      <Route path='/about' element={<About />} />
      <Route path='/speech' element={<Speech />} />
      <Route path='/speech/:id' element={<SpeechDetail />} />
      <Route path='/new' element={<NewPhoto />} />
      <Route path='/old' element={<OldPhoto />} />



    </Routes>
  )
}

export default MyRouter