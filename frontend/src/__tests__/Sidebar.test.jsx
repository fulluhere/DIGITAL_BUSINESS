import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import Sidebar from "../components/Layouts/Sidebar/sidebar";

describe("Sidebar", () => {
  it("links to every top-level page", () => {
    render(
      <MemoryRouter initialEntries={["/dashboard"]}>
        <Sidebar />
      </MemoryRouter>
    );

    expect(screen.getByTitle("Dashboard")).toHaveAttribute("href", "/dashboard");
    expect(screen.getByTitle("Calender")).toHaveAttribute("href", "/calender");
    expect(screen.getByTitle("Trello board")).toHaveAttribute("href", "/board");
    expect(screen.getByTitle("Users")).toHaveAttribute("href", "/users");
  });
});
