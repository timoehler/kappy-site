import React, { useState } from "react";
import Button from "react-bootstrap/Button";
import Form from "react-bootstrap/Form";

import "bootstrap/dist/css/bootstrap.min.css";

import "./App.css";

const isReady = true;
const App = () => {
  const [solved, setSolved] = useState(false);

  if (!isReady) {
    return (
      <div className="App">
        <header className="App-header">?</header>
      </div>
    );
  }

  return (
    <div className={`main-app ${solved ? "solved" : "not-solved"}`}>
      <h1>The Crocker Code</h1>

      <div>
        <div class="form-floating">
          <input
            type="text"
            class="form-control"
            id="blueInput"
            placeholder="○"
          />
          <label className="blue" for="blueInput">
            <strong>○</strong>
          </label>
        </div>
        <div class="form-floating">
          <input
            type="text"
            class="form-control"
            id="yellowInput"
            placeholder="○"
          />
          <label className="yellow" for="yellowInput">
            <strong>○</strong>
          </label>
        </div>
        <div class="form-floating">
          <input
            type="text"
            class="form-control"
            id="blackInput"
            placeholder="○"
          />
          <label className="black" for="blackInput">
            <strong>○</strong>
          </label>
        </div>
        <div class="form-floating">
          <input
            type="text"
            class="form-control"
            id="greenInput"
            placeholder="○"
          />
          <label className="green" for="greenInput">
            <strong>○</strong>
          </label>
        </div>
        <div class="form-floating">
          <input
            type="text"
            class="form-control"
            id="redInput"
            placeholder="○"
          />
          <label className="red" for="redInput">
            <strong>○</strong>
          </label>
        </div>
      </div>

      <Button onClick={() => setSolved(true)}>Submit</Button>
    </div>
  );
};

export default App;
