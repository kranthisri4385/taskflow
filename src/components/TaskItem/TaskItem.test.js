import { render, screen } from "@testing-library/react";
import TaskItem from "./TaskItem";

const task = {
  id: 1,
  text: "Learn React",
  completed: false,
};

test("renders task item with delete button", () => {
  render(
    <TaskItem
      task={task}
      toggleTask={() => {}}
      deleteTask={() => {}}
    />
  );

  expect(screen.getByText("Learn React")).toBeInTheDocument();
  expect(
    screen.getByRole("button", { name: /delete/i })
  ).toBeInTheDocument();
});