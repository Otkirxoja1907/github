import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import sss from './assets/sss.png'
import fff from './assets/dok.png'



function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <div>
        <header>
          <nav className='mini-box-1'>
            <img className='sss-img' src={sss} alt="" />
            <ul className='box-1'>
              <li><a className='dew' href="#">Home</a></li>
              <li><a className='dew' href="#">Category</a></li>
              <li><a className='dew' href="#">About</a></li>
              <li><a className='dew' href="#">Contact</a></li>
            </ul>
          <div className="sreach">
            <input className='inp' type="text" placeholder='Search something here!' />
          </div>
          <div className='btn'>
            <button className='btn-1'>Join the community</button>
          </div>
          <select className='drb'>
            <option value="">💴 VDN</option>
            <option value="">💵 SMM</option>
            <option value="">💶 NWM</option>
            <option value="">💷 NDM</option>
          </select>
          </nav>
          <div className="mini-box-2">
            <div className="text3">
              <p className='mini-tx-1'>One more friend</p>
              <p className='mini-tx-1'>Thousands more fun!</p>
              <p className='mini-tx-2'>Having a pet means you have more joy, a new friend, a happy person who will always be with you to have fun. We have 200+ different pets that can meet your needs!</p>
            </div>
            <div className="dock">
              <img className='mmm' src={fff} alt="" />
            </div>
          </div>
            <div className="btm-1">
              <button className='btn-2'>View Intro </button>
              <button className='btn-3'>Explore Now</button>
            </div>
        </header>
        <main>
          <div className='mini-box-con'>
            <div className="txt-1">
            <p>Whats new?</p>
            <div className='txt'>
            <p>Take a look at some of our pets</p>
            <button>View more</button>
            </div>
            </div>
          </div>
        </main>
      </div>
    </>
  )
}

export default App
