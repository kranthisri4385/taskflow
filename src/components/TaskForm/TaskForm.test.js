import { render, screen } from "@testing-library/react";
import TaskForm from "./TaskForm";

test("renders input and Add Task button", () => {
  render(<TaskForm addTask={() => {}} />);

  expect(screen.getByPlaceholderText(/enter a task/i)).toBeInTheDocument();
  expect(
    screen.getByRole("button", { name: /add task/i })
  ).toBeInTheDocument();
});