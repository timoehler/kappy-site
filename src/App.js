import React, { useState } from "react";
import Button from "react-bootstrap/Button";
import Form from "react-bootstrap/Form";
import Image from "react-bootstrap/Image";

import "bootstrap/dist/css/bootstrap.min.css";

import "./App.css";

const isReady = true;
const App = () => {
  const [blueSolved, setBlueSolved] = useState(false);
  const [yellowSolved, setYellowSolved] = useState(false);
  const [blackSolved, setBlackSolved] = useState(false);
  const [greenSolved, setGreenSolved] = useState(false);
  const [redSolved, setRedSolved] = useState(false);

  const allSolved =
    blueSolved && yellowSolved && blackSolved && greenSolved && redSolved;

  if (!isReady) {
    return (
      <div className="App">
        <header className="App-header">?</header>
      </div>
    );
  }

  return (
    <div className={`main-app ${allSolved ? "all-solved" : "all-not-solved"}`}>
      <h1>The Crocker Code</h1>
      <div>
        <div className="blue input-container">
          <div class="form-floating">
            <input
              type="text"
              class="form-control"
              id="blueInput"
              placeholder="○"
              onChange={(e) => {
                setBlueSolved(e.target.value?.toLowerCase() === "nowhere");
              }}
            />
            <label for="blueInput">
              <strong>○</strong>
            </label>
          </div>
          <Image
            className={`green-check ${blueSolved ? "solved" : "not-solved"}`}
            src="checkmark.png"
          />
        </div>

        <div className="yellow input-container">
          <div class="form-floating">
            <input
              type="text"
              class="form-control"
              id="yellowInput"
              placeholder="○"
              onChange={(e) => {
                setYellowSolved(e.target.value?.toLowerCase() === "happy");
              }}
            />
            <label for="yellowInput">
              <strong>○</strong>
            </label>
          </div>
          <Image
            className={`green-check ${yellowSolved ? "solved" : "not-solved"}`}
            src="checkmark.png"
          />
        </div>

        <div className="black input-container">
          <div class="form-floating">
            <input
              type="text"
              class="form-control"
              id="blackInput"
              placeholder="○"
              onChange={(e) => {
                setBlackSolved(e.target.value?.toLowerCase() === "zelda");
              }}
            />
            <label for="blackInput">
              <strong>○</strong>
            </label>
          </div>
          <Image
            className={`green-check ${blackSolved ? "solved" : "not-solved"}`}
            src="checkmark.png"
          />
        </div>

        <div className="green input-container">
          <div class="form-floating">
            <input
              type="text"
              class="form-control"
              id="greenInput"
              placeholder="○"
              onChange={(e) => {
                setGreenSolved(e.target.value?.toLowerCase() === "teabox");
              }}
            />
            <label for="yellowInput">
              <strong>○</strong>
            </label>
          </div>
          <Image
            className={`green-check ${greenSolved ? "solved" : "not-solved"}`}
            src="checkmark.png"
          />
        </div>

        <div className="red input-container">
          <div class="form-floating">
            <input
              type="text"
              class="form-control"
              id="redInput"
              placeholder="○"
              onChange={(e) => {
                setRedSolved(e.target.value?.toLowerCase() === "vodka");
              }}
            />
            <label for="redInput">
              <strong>○</strong>
            </label>
          </div>
          <Image
            className={`green-check ${redSolved ? "solved" : "not-solved"}`}
            src="checkmark.png"
          />
        </div>
      </div>
      {allSolved && <Button onClick={() => console.log("tada")}>Submit</Button>}
    </div>
  );
};

export default App;
