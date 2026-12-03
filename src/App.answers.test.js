import { act, fireEvent, render, screen } from "@testing-library/react";
import App from "./App";

test.each(["800.85", " 800.85 ", "$800.85", " $800.85$ "])("accepts magical spell cost %p", (value) => {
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

test("dismisses the keyboard only after all answers are correct and reveals the final question", () => {
  jest.useFakeTimers();
  render(<App />);
  act(() => {
    jest.advanceTimersByTime(5800);
  });

  const answers = [
    "ilovegoose",
    "octane",
    "jenny",
    "7",
    "a",
    "lion",
    "800.85",
    "clare",
    "recorder",
    "1770 thielen 458",
  ];
  const inputs = screen.getAllByRole("textbox");
  inputs.forEach((input, i) => {
    input.focus();
    if (i === inputs.length - 1) {
      fireEvent.change(input, { target: { value: "incorrect" } });
      expect(input).toHaveFocus();
    }
    fireEvent.change(input, { target: { value: answers[i] } });
    if (i < inputs.length - 1) {
      expect(input).toHaveFocus();
    }
  });

  expect(inputs[inputs.length - 1]).not.toHaveFocus();
  expect(screen.getByLabelText("progress")).toHaveTextContent("10 / 10");
  act(() => {
    jest.advanceTimersByTime(6500);
  });
  expect(
    screen.getByRole("heading", {
      name: "Here is your final question to reveal the code...",
    }),
  ).toBeInTheDocument();
  act(() => {
    jest.advanceTimersByTime(6000);
  });
  expect(
    screen.getByRole("heading", {
      name: "What does everyone say on the slide?",
    }),
  ).toBeInTheDocument();
  jest.useRealTimers();
});
