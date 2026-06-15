import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Nav from './components/Nav'
import Home from './pages/Home'
import About from './pages/About'
import Tuling from './pages/work/Tuling'
import Nexelio from './pages/work/Nexelio'
import Huanxin from './pages/work/Huanxin'
import IShipping from './pages/work/IShipping'
import './styles/base.css'

export default function App() {
  return (
    <BrowserRouter>
      <Nav />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/work/tuling" element={<Tuling />} />
        <Route path="/work/nexelio" element={<Nexelio />} />
        <Route path="/work/huanxin" element={<Huanxin />} />
        <Route path="/work/ishipping" element={<IShipping />} />
      </Routes>
    </BrowserRouter>
  )
}
