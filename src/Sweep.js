import React, { useCallback, useEffect, useRef, useState } from "react";

import "./Sweep.css";

const COLS = 10;
const ROWS = 26;
const RANDOM_MINES = 25; // 30
// [row, col]
const FIXED_MINES = [
  [8, 0], // i
  [11, 1], // l
  [14, 2], // o
  [21, 3], // v
  [4, 4], // e
  [6, 5], // g
  [14, 6], // o
  [14, 7], // o
  [18, 8], // s
  [4, 9], // e
];

const FIXED_KEYS = new Set(FIXED_MINES.map(([r, c]) => `${r}-${c}`));

const NUM_COLORS = [
  "",
  "#0000ff",
  "#008000",
  "#ff0000",
  "#000080",
  "#800000",
  "#008080",
  "#000000",
  "#808080",
];

const neighbors = (r, c) => {
  const out = [];
  for (let dr = -1; dr <= 1; dr++) {
    for (let dc = -1; dc <= 1; dc++) {
      const nr = r + dr;
      const nc = c + dc;
      if ((dr || dc) && nr >= 0 && nr < ROWS && nc >= 0 && nc < COLS) {
        out.push([nr, nc]);
      }
    }
  }
  return out;
};

const newGame = () => {
  const cells = Array.from({ length: ROWS }, () =>
    Array.from({ length: COLS }, () => ({
      mine: false,
      open: false,
      flag: false,
      count: 0,
    })),
  );
  FIXED_MINES.forEach(([r, c]) => {
    cells[r][c].mine = true;
  });
  let placed = 0;
  while (placed < RANDOM_MINES) {
    const r = Math.floor(Math.random() * ROWS);
    const c = Math.floor(Math.random() * COLS);
    if (!cells[r][c].mine) {
      cells[r][c].mine = true;
      placed++;
    }
  }
  for (let r = 0; r < ROWS; r++) {
    for (let c = 0; c < COLS; c++) {
      cells[r][c].count = neighbors(r, c).filter(
        ([nr, nc]) => cells[nr][nc].mine,
      ).length;
    }
  }
  return cells;
};

const TOTAL_MINES = FIXED_MINES.length + RANDOM_MINES;

const pad = (n) => String(Math.max(-99, Math.min(999, n))).padStart(3, "0");

const Sweep = () => {
  const [cells, setCells] = useState(newGame);
  const [status, setStatus] = useState("ready"); // ready | playing | won | lost
  const [seconds, setSeconds] = useState(0);
  const [flagMode, setFlagMode] = useState(false);
  const [pressing, setPressing] = useState(false);
  const longPress = useRef(null);
  const longPressed = useRef(false);
  const lastTouch = useRef(0);

  useEffect(() => {
    if (status !== "playing") return undefined;
    const id = setInterval(() => setSeconds((s) => s + 1), 1000);
    return () => clearInterval(id);
  }, [status]);

  const reset = () => {
    setCells(newGame());
    setStatus("ready");
    setSeconds(0);
  };

  const toggleFlag = useCallback(
    (r, c) => {
      if (status === "won" || status === "lost") return;
      setCells((prev) => {
        if (prev[r][c].open) return prev;
        const next = prev.map((row) => row.map((cell) => ({ ...cell })));
        next[r][c].flag = !next[r][c].flag;
        return next;
      });
    },
    [status],
  );

  const reveal = (r, c) => {
    if (status === "won" || status === "lost") return;
    const cell = cells[r][c];
    if (cell.open || cell.flag) return;
    const next = cells.map((row) => row.map((x) => ({ ...x })));
    if (next[r][c].mine) {
      next.forEach((row) =>
        row.forEach((x) => {
          if (x.mine && !x.flag) x.open = true;
        }),
      );
      next[r][c].exploded = true;
      setCells(next);
      setStatus("lost");
      return;
    }
    const stack = [[r, c]];
    while (stack.length) {
      const [cr, cc] = stack.pop();
      const x = next[cr][cc];
      if (x.open || x.flag) continue;
      x.open = true;
      if (x.count === 0) stack.push(...neighbors(cr, cc));
    }
    const won = next.every((row) => row.every((x) => x.mine || x.open));
    if (won) {
      next.forEach((row) =>
        row.forEach((x) => {
          if (x.mine) x.flag = true;
        }),
      );
    }
    setCells(next);
    setStatus(won ? "won" : "playing");
  };

  const onTap = (r, c) => {
    if (longPressed.current) {
      longPressed.current = false;
      return;
    }
    if (flagMode) toggleFlag(r, c);
    else reveal(r, c);
  };

  const startPress = (r, c) => {
    longPressed.current = false;
    lastTouch.current = Date.now();
    clearTimeout(longPress.current);
    longPress.current = setTimeout(() => {
      longPressed.current = true;
      toggleFlag(r, c);
    }, 450);
  };
  const endPress = () => clearTimeout(longPress.current);

  const flags = cells.reduce(
    (n, row) => n + row.filter((x) => x.flag).length,
    0,
  );
  const face =
    status === "won" ? "😎" : status === "lost" ? "😵" : pressing ? "😮" : "🙂";

  return (
    <div className="sweep-page">
      <div className="sweep-window">
        <div className="sweep-header">
          <div className="sweep-lcd">{pad(TOTAL_MINES - flags)}</div>
          <button className="sweep-face" onClick={reset}>
            {face}
          </button>
          <div className="sweep-lcd">{pad(seconds)}</div>
        </div>
        <div
          className="sweep-grid"
          style={{ gridTemplateColumns: `auto repeat(${COLS}, 1fr)` }}
          onContextMenu={(e) => e.preventDefault()}
          onMouseDown={() => setPressing(true)}
          onMouseUp={() => setPressing(false)}
          onMouseLeave={() => setPressing(false)}
        >
          <div className="sweep-head" />
          {Array.from({ length: COLS }, (_, c) => (
            <div key={`h${c}`} className="sweep-head">
              {c + 1}
            </div>
          ))}
          {cells.map((row, r) => [
            <div key={`l${r}`} className="sweep-head">
              {String.fromCharCode(65 + r)}
            </div>,
            ...row.map((cell, c) => {
              let content = "";
              let cls = "sweep-cell";
              if (cell.open) {
                cls += " open";
                if (cell.mine) {
                  content = "💣";
                  if (cell.exploded) cls += " exploded";
                } else if (cell.count) {
                  content = cell.count;
                }
              } else if (cell.flag) {
                content = status === "lost" && !cell.mine ? "❌" : "🚩";
              }
              if (status === "won" && FIXED_KEYS.has(`${r}-${c}`)) {
                cls += " fixed-won";
                content = "💣";
              }
              return (
                <div
                  key={`${r}-${c}`}
                  className={cls}
                  style={
                    cell.open && !cell.mine
                      ? { color: NUM_COLORS[cell.count] }
                      : undefined
                  }
                  onClick={() => onTap(r, c)}
                  onContextMenu={(e) => {
                    e.preventDefault();
                    // Touch long-presses are handled by the timer; the
                    // synthesized contextmenu would toggle the flag back off.
                    if (Date.now() - lastTouch.current > 1500) toggleFlag(r, c);
                  }}
                  onTouchStart={() => startPress(r, c)}
                  onTouchEnd={endPress}
                  onTouchMove={endPress}
                >
                  {content}
                </div>
              );
            }),
          ])}
        </div>
        <button
          className={`sweep-mode ${flagMode ? "on" : ""}`}
          onClick={() => setFlagMode((m) => !m)}
        >
          {flagMode ? "🚩 Flag mode" : "⛏ Dig mode"}
        </button>
      </div>
    </div>
  );
};

export default Sweep;
