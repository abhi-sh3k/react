import { useState } from 'react'
import './App.css'

function App() {
  const [bgColor, setColor] = useState('gray')

  return (
    <>
      <div className='w-full h-screen' style={{ backgroundColor: bgColor }}>
        <div className="fixed flex flex-wrap gap-2 justify-center bottom-10 inset-x-0">
          <div className='flex flex-wrap gap-2 justify-center items-center bg-white px-10 py-2 rounded-full shadow-lg'>
            <button className='bg-red-500 hover:bg-red-700 px-2 m-1 rounded-full text-white hover:cursor-pointer' onClick={() => setColor('red')}>Red</button>
            <button className='bg-green-500 hover:bg-green-700 px-2 m-1 rounded-full text-white hover:cursor-pointer' onClick={() => setColor('green')}>Green</button>
            <button className='bg-blue-500 hover:bg-blue-700 px-2 m-1 rounded-full text-white hover:cursor-pointer' onClick={() => setColor('blue')}>Blue</button>
            <button className='bg-yellow-500 hover:bg-yellow-700 px-2 m-1 rounded-full text-white hover:cursor-pointer' onClick={() => setColor('yellow')}>Yellow</button>
            <button className='bg-purple-500 hover:bg-purple-700 px-2 m-1 rounded-full text-white hover:cursor-pointer' onClick={() => setColor('purple')}>Purple</button>
            <button className='bg-gray-500 hover:bg-gray-700 px-2 m-1 rounded-full text-white hover:cursor-pointer' onClick={() => setColor('gray')}>Gray</button>
          </div>
        </div>
      </div>
    </>
  )
}

export default App
