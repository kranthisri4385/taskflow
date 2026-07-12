import { render, screen } from "@testing-library/react";
import ApiTasks from "./ApiTasks";

test("renders loading message initially", () => {
  render(<ApiTasks />);

  expect(screen.getByText(/loading tasks/i)).toBeInTheDocument();
});