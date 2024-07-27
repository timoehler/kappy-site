import React, { useState } from "react";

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
    <div className={`${allSolved ? "all-solved" : "all-not-solved"}`}>
      <div className="main-app-wrapper">
        <div className="main-app">
          <div className="vertical-layout">
            <div className="crocker-code-logo" />
            <div>
              <form class={`row g-3 ${blueSolved ? "was-validated" : ""}`}>
                <div className="blue input-container">
                  <div class="form-floating">
                    <input
                      type="text"
                      class="form-control"
                      id="blueInput"
                      placeholder="Literature"
                      onChange={(e) => {
                        setBlueSolved(
                          e.target.value?.toLowerCase() === "nowhere",
                        );
                      }}
                    />
                    <label for="blueInput">
                      <strong>Literature</strong>
                    </label>
                  </div>
                </div>
              </form>

              <form class={`row g-3 ${yellowSolved ? "was-validated" : ""}`}>
                <div className="yellow input-container">
                  <div class="form-floating">
                    <input
                      type="text"
                      class="form-control"
                      id="yellowInput"
                      placeholder="Photography"
                      onChange={(e) => {
                        setYellowSolved(
                          e.target.value?.toLowerCase() === "happy",
                        );
                      }}
                    />
                    <label for="yellowInput">
                      <strong>Photography</strong>
                    </label>
                  </div>
                </div>
              </form>

              <form class={`row g-3 ${blackSolved ? "was-validated" : ""}`}>
                <div className="black input-container">
                  <div class="form-floating">
                    <input
                      type="text"
                      class="form-control"
                      id="blackInput"
                      placeholder="Entertainment"
                      onChange={(e) => {
                        setBlackSolved(
                          e.target.value?.toLowerCase() === "zelda",
                        );
                      }}
                    />
                    <label for="blackInput">
                      <strong>Entertainment</strong>
                    </label>
                  </div>
                </div>
              </form>

              <form class={`row g-3 ${greenSolved ? "was-validated" : ""}`}>
                <div className="green input-container">
                  <div class="form-floating">
                    <input
                      type="text"
                      class="form-control"
                      id="greenInput"
                      placeholder="Athletics"
                      onChange={(e) => {
                        setGreenSolved(
                          e.target.value?.toLowerCase() === "teabox",
                        );
                      }}
                    />
                    <label for="yellowInput">
                      <strong>Athletics</strong>
                    </label>
                  </div>
                </div>
              </form>

              <form class={`row g-3 ${redSolved ? "was-validated" : ""}`}>
                <div className="red input-container">
                  <div class="form-floating">
                    <input
                      type="text"
                      class="form-control"
                      id="redInput"
                      placeholder="Home Improvements"
                      onChange={(e) => {
                        setRedSolved(e.target.value?.toLowerCase() === "vodka");
                      }}
                    />
                    <label for="redInput">
                      <strong>Home Improvements</strong>
                    </label>
                  </div>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default App;
