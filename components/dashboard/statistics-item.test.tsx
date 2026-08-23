import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import StatisticsItem from "@/components/dashboard/statistics-item";

describe("StatisticsItem", () => {
  it("renders the title", () => {
    render(
      <StatisticsItem
        title="Total Products"
        value={42}
        icon={<span>icon</span>}
      />,
    );
    expect(screen.getByText("Total Products")).toBeInTheDocument();
  });
  it("renders the value", () => {
    render(
      <StatisticsItem
        title="Total Products"
        value={42}
        icon={<span>icon</span>}
      />,
    );
    expect(screen.getByText("42")).toBeInTheDocument();
  });
  it("renders the icon", () => {
    render(
      <StatisticsItem
        title="Total Products"
        value={42}
        icon={<span data-testid="stats-icon">📊</span>}
      />,
    );
    expect(screen.getByTestId("stats-icon")).toBeInTheDocument();
  });
});
