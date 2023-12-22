import {useState} from 'react'
import Button from 'react-bootstrap/Button';
import { getSunrise, getSunset } from 'sunrise-sunset-js';

import 'bootstrap/dist/css/bootstrap.min.css';


import './App.css';

function App() {
  const [enabled, setEnabled] = useState(false)
  const [clicked, setClicked] = useState(false)

  const sunset = getSunset(44.918269, -93.530696)

  console.log(`Try coming back at sunset... scheduled for ${sunset}`)
  return (
    <div className="App">
      <header className="App-header">
        {!clicked && <div>
        Happy Birthday Kappy!
        <p>Come back at sunset</p>
          <Button onClick={() => setClicked(true)}>Get your clue</Button>
        </div>}
       
        {clicked && <div className='App-logo'>R</div>}
      </header>
    </div>
    
  );
}

export default App;
