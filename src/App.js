import { useState } from "react";
import Button from "react-bootstrap/Button";

import "bootstrap/dist/css/bootstrap.min.css";

import "./App.css";

const isReady = false;
function App() {

  const [solved, setSolved] = useState(false);

  if (!isReady){
    return(
    <div className="App">
    <header className="App-header">
      ?
    </header>
  </div>)
  }
  return (
    <div className={`main-app ${solved ? 'solved' : 'not-solved'}`}>
      New App
      <Button onClick={()=> setSolved(true)}>Submit</Button>
    </div>
  );
}

export default App;
