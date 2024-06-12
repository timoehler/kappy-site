import { useState } from "react";
import moment from "moment";
import Button from "react-bootstrap/Button";
import { getSunset, getSunrise } from "sunrise-sunset-js";

import "bootstrap/dist/css/bootstrap.min.css";

import "./App.css";

function App() {
  const [isSunset, setIsSunset] = useState(false);
  const [clicked, setClicked] = useState(false);

  const sunset = getSunset(44.918269, -93.530696);
  const sunrise = getSunrise(44.918269, -93.530696);

  setInterval(myCallback, 1000);

  function myCallback(a, b) {
    if (moment().isSame(moment(sunset), "minute") || moment().isSame(moment(sunrise), "minute") || moment().add(1,"minute").isSame(moment(sunset), "minute")) {
      setIsSunset(true);
    } else {
      setIsSunset(false)
    }
  }

  console.log(`Try coming back at sunrise or sunset... scheduled for ${moment(sunrise).format('h:mm a')} and ${moment(sunset).format('h:mm a')}!`);
  return (
    <div className="App">
      <header className="App-header">
        {!clicked && (
          <div>
            <p>You're at the right spot to read this clue's rhyme, but the clock in your kitchen will tell you the time.</p>
            {isSunset && (
              <Button onClick={() => setClicked(true)}>Get your clue</Button>
            )}
          </div>
        )}

        {clicked && <div className="App-logo">R</div>}
      </header>
    </div>
  );
}

export default App;
