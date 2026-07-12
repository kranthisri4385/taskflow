import { render, screen } from "@testing-library/react";
import App from "./App";

test("renders TaskFlow heading", () => {
  render(<App />);
  const heading = screen.getByText(/TaskFlow/i);
  expect(heading).toBeInTheDocument();
});