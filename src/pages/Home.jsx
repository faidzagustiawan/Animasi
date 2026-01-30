import { Link } from 'react-router-dom'

const motions = [
  { name: 'Drag', path: '/drag' },
  { name: 'Enter Animation', path: '/enteranimation' },
  { name: 'Springbox', path: '/spring' },
  { name: 'Exit Animation', path: '/exitanimation' },
  { name: 'Gestures', path: '/gestures' },
  { name: 'Count Up', path: '/count' },
  { name: 'Keyframes', path: '/keyframes' },
  { name: '3D Spinning Cube', path: '/spinning3dcube' },
  { name: 'Follow Pointer', path: '/followpointer' },
  { name: 'Parallax', path: '/parallax' },
  { name: 'Path Morphing', path: '/pathmorphing' },
  { name: 'More coming soon...', path: '/' },
]

export default function Home() {
  return (
    <div className="page">
      <h1>🎬 Motion Playground</h1>
      <p>1 halaman = 1 eksperimen motion</p>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mt-4">
        {motions.map(m => (
          <Link key={m.path} to={m.path} className="card">
            {m.name}
          </Link>
        ))}
      </div>
    </div>
  )
}
