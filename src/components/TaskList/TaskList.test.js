import { render, screen } from "@testing-library/react";
import TaskList from "./TaskList";

const tasks = [
  { id: 1, text: "Learn React", completed: false },
  { id: 2, text: "Build Project", completed: true },
];

test("renders task list", () => {
  render(
    <TaskList
      tasks={tasks}
      toggleTask={() => {}}
      deleteTask={() => {}}
    />
  );

  expect(screen.getByText("Learn React")).toBeInTheDocument();
  expect(screen.getByText("Build Project")).toBeInTheDocument();
});