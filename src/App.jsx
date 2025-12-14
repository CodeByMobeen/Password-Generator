import React from 'react'
import Button from 'react-bootstrap/Button';
import 'bootstrap/dist/css/bootstrap.min.css';
import './App.css'
import{useState, useCallback,useEffect,useRef} from 'react'
function App() {
  // state
  const [length, setLength] = useState(12)

  const [numberAllowed, setNumberAllowed] = useState(false)
  const [characterAllowed, setCharacterAllowed] = useState(false)

  const [password, setPassword] = useState('')

  // useRef hook
  const passwordRef = useRef(null)

//usecall back hook

  const PasswordGenerator = useCallback(() => {
    let pass = ''
    let str = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz'

    // include digits and symbols conditionally
    if (numberAllowed) str += '0123456789'
    if (characterAllowed) str += '@#$%^&*()_+~`|}{[]:;?><,./-='

    // fallback to digits if str becomes empty (shouldn't happen)
    if (!str.length) str = '0123456789'

    for (let i = 0; i < length; i++) {
      const idx = Math.floor(Math.random() * str.length)
      pass += str.charAt(idx)
    }

    setPassword(pass)
  }, [length, numberAllowed, characterAllowed])

 //optional chaning operator 
 const copypasswordToclipboard = useCallback(() => {
  if (passwordRef.current) {
    passwordRef.current.select()
    passwordRef.current.setSelectionRange(0, 9999)
    window.navigator.clipboard.writeText(password || '')
  }
 }, [password])












 useEffect(() => {
    PasswordGenerator()
  }, [PasswordGenerator])





  return (
    <div>
      <div className='container'>
        <h1>PASSWORD GENERATOR</h1>
        
        <input
          type='text'
          ref={passwordRef}
          value={password}
          readOnly
          placeholder='Generated password'
        />

        <Button variant="primary" onClick={copypasswordToclipboard}>Copy</Button>{''}
        <br />
        <br />
        <label>Length: {length}</label>
        <input
          type="range"
          min={4}
          max={64}
          value={length}
          onChange={(e) => setLength(Number(e.target.value))}
        />

        <div>
          <input
            id="numbers"
            type="checkbox"
            checked={numberAllowed}
            onChange={(e) => setNumberAllowed(e.target.checked)}
          />
          <label htmlFor="numbers"> numbers</label>
        </div>

        <div>
          <input
            id="characters"
            type="checkbox"
            checked={characterAllowed}
            onChange={(e) => setCharacterAllowed(e.target.checked)}
          />
          <label htmlFor="characters"> characters</label>
        </div>
      </div>
    </div>
  )
}

export default App;
