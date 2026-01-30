import { Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import Drag from './pages/motions/Drag'
import EnterAnimation from './pages/motions/EnterAnimation'
import Spring from './pages/motions/Springbox'
import ExitAnimation from './pages/motions/ExitAnimation'
import Gestures from './pages/motions/Gestures'
import Count from './pages/motions/Count'
import Keyframes from './pages/motions/Keyframes'
import Spinning3DCube from './pages/motions/Spinning3DCube'
import FollowPointer from './pages/motions/FollowPointer'
import Parallax from './pages/motions/Parallax'
import PathMorphing from './pages/motions/ParhMorphing'

export default function App() {

  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/drag" element={<Drag />} />
      <Route path="/enteranimation" element={<EnterAnimation />} />
      <Route path="/spring" element={<Spring />} />
      <Route path="/exitanimation" element={<ExitAnimation />} />
      <Route path="/gestures" element={<Gestures />} />
      <Route path="/count" element={<Count />} />
      <Route path="/keyframes" element={<Keyframes />} />
      <Route path="/spinning3dcube" element={<Spinning3DCube />} />
      <Route path="/followpointer" element={<FollowPointer />} />
      <Route path="/parallax" element={<Parallax />} />
      <Route path="/pathmorphing" element={<PathMorphing />} />
    </Routes>
  )
}
