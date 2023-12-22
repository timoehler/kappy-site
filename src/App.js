import { useState } from "react";
import moment from "moment";
import Button from "react-bootstrap/Button";
import { getSunset } from "sunrise-sunset-js";

import "bootstrap/dist/css/bootstrap.min.css";

import "./App.css";

function App() {
  const [isSunset, setIsSunset] = useState(false);
  const [clicked, setClicked] = useState(false);

  const sunset = getSunset(44.918269, -93.530696);

  setInterval(myCallback, 1000);

  function myCallback(a, b) {
    if (moment().isSame(moment(sunset), "minute")) {
      setIsSunset(true);
    }
  }

  console.log(`Try coming back at sunset... scheduled for ${moment(sunset).format('h:mm a')}`);
  return (
    <div className="App">
      <header className="App-header">
        {!clicked && (
          <div>
            Happy Birthday Kappy!
            <p>Come back at sunset</p>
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
