import { act, fireEvent, render, screen } from "@testing-library/react";
import App from "./App";

test.each(["800.85", " 800.85 "])("accepts magical spell cost %p", (value) => {
  jest.useFakeTimers();
  render(<App />);
  act(() => {
    jest.advanceTimersByTime(5800);
  });

  const answer = screen.getByLabelText("How much does the magical spell cost?");
  fireEvent.change(answer, { target: { value: "800.84" } });
  expect(answer).not.toHaveAttribute("readonly");
  expect(screen.getByLabelText("progress")).toHaveTextContent("0 / 10");

  fireEvent.change(answer, { target: { value } });
  expect(answer).toHaveAttribute("readonly");
  expect(screen.getByLabelText("progress")).toHaveTextContent("1 / 10");
  jest.useRealTimers();
});
