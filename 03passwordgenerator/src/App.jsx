import { useState, useCallback, useEffect, useRef } from 'react'
import './App.css'

function App() {
  const [length, setLength] = useState(8)
  const [addNumbers, setAddNumbers] = useState(false)
  const [addspecialChars, setAddSpecialChars] = useState(false)
  const [password, setPassword] = useState('')

  const generatePasword = useCallback(() => {
    let characters = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ'
    if (addNumbers) {
      characters += '0123456789'
    }
    if (addspecialChars) {
      characters += '!@#$%^&*()_+~`|}{[]:;?><,./-='
    }

    let generatedPassword = ''
    for (let i = 0; i < length; i++) {
      const randomIndex = Math.floor(Math.random() * characters.length)
      generatedPassword += characters[randomIndex]
    }
    setPassword(generatedPassword)   

  }, [length, addNumbers, addspecialChars])

  const passwordRef = useRef(null)

  useEffect(() => {
    generatePasword()
  }, [length, addNumbers, addspecialChars, setPassword])

  const copyToClipboard = useCallback(() => {
    passwordRef.current.select()
    passwordRef.current.setSelectionRange(0, 30)
    navigator.clipboard.writeText(password)
  }, [password])

  return (
    <>
      <div className='bg-black text-white w-full h-screen'>
        <div className='bg-gray-700 p-8 rounded-lg shadow-lg max-w-lg mx-auto'>
          <h1 className='text-white text-xl text-center'>Password Generator</h1>
          <div>
            <div className='bg-white rounded-md flex items-center justify-between mt-3'>
              <input type="text" value={password} readOnly placeholder='password' 
                  ref={passwordRef} className='text-gray-500 w-full py-2 px-2 outline-none'/>
              <button type='button' onClick={copyToClipboard} className='bg-blue-500 text-white px-4 py-2 rounded-md hover:bg-blue-600 hover:cursor-pointer'>Copy</button>
            </div>
            <div className='flex items-center gap-2 mt-3'>
              <div className='flex flex-wrap gap-2'>
                <input
                  type="range"
                  id="length"
                  min="4"
                  max="25"
                  value={length}
                  onChange={(e) => setLength(parseInt(e.target.value))}
                />
                <label htmlFor="length">Length: {length}</label>
              </div>
              <div className='flex flex-wrap gap-2'>
                <input
                  type="checkbox"
                  id="numbers"
                  checked={addNumbers}
                  onChange={(e) => setAddNumbers(e.target.checked)}
                />
                <label htmlFor="numbers">Numbers</label>
              </div>
              <div className='flex flex-wrap gap-2'>
                <input
                  type="checkbox"
                  id="special"
                  checked={addspecialChars}
                  onChange={(e) => setAddSpecialChars(e.target.checked)}
                />
                <label htmlFor="special">Characters</label>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

export default App
