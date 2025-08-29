import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import App from "./App";

describe("Todo App", () => {
  test("можно добавить новую задачу", async () => {
    render(<App />);
    const input = screen.getByPlaceholderText("Новая задача");
    const addButton = screen.getByText("Добавить");

    await userEvent.type(input, "Test task");
    await userEvent.click(addButton);

    expect(screen.getByText("Test task")).toBeInTheDocument();
    expect(input).toHaveValue("");
  });

  test("можно отметить задачу как выполненную", async () => {
    render(<App />);
    const input = screen.getByPlaceholderText("Новая задача");
    const addButton = screen.getByText("Добавить");

    await userEvent.type(input, "Task 1");
    await userEvent.click(addButton);

    const checkbox = screen.getByRole("checkbox");
    await userEvent.click(checkbox);

    expect(checkbox).toBeChecked();
    expect(screen.getByText("Task 1")).toHaveClass("line-through");
  });

  test("фильтры показывают правильные задачи", async () => {
    render(<App />);
    const input = screen.getByPlaceholderText("Новая задача");
    const addButton = screen.getByText("Добавить");

    await userEvent.type(input, "Task 1");
    await userEvent.click(addButton);
    await userEvent.type(input, "Task 2");
    await userEvent.click(addButton);

    const checkbox = screen.getAllByRole("checkbox")[0];
    await userEvent.click(checkbox); 

    await userEvent.click(screen.getByText("Активные"));
    expect(screen.queryByText("Task 1")).not.toBeInTheDocument();
    expect(screen.getByText("Task 2")).toBeInTheDocument();

    await userEvent.click(screen.getByText("Выполненные"));
    expect(screen.getByText("Task 1")).toBeInTheDocument();
    expect(screen.queryByText("Task 2")).not.toBeInTheDocument();
  });
});
