import Button from 'react-bootstrap/Button';
import { getSunrise, getSunset } from 'sunrise-sunset-js';

import 'bootstrap/dist/css/bootstrap.min.css';


import './App.css';

function App() {

  const sunset = getSunset(44.918269, -93.530696)

  console.log(`Try coming back at sunset... scheduled for ${sunset}`)
  return (
    <div className="App">
      <header className="App-header">
        Happy Birthday Kappy!
        <p>Come back at sunset</p>
        <Button>Get your clue</Button>
      </header>
    </div>
    
  );
}

export default App;
