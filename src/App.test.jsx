import { render, screen } from "@testing-library/react";
import App from "./App";
import { claimFactor } from "./SSClaimCalculator";
import { computePIA } from "./SSAmountCalculator";
import { buildBrackets, computeTax } from "./taxData";

// recharts' ResponsiveContainer needs ResizeObserver, which jsdom lacks.
global.ResizeObserver = class {
  observe() {}
  unobserve() {}
  disconnect() {}
};

test("renders the home page and navigation", () => {
  render(<App />);
  expect(screen.getByText(/Plan your money/i)).toBeInTheDocument();
  expect(screen.getByRole("button", { name: /Retirement/ })).toBeInTheDocument();
});

test("Social Security claim factors match SSA rules (FRA 67)", () => {
  expect(claimFactor(62)).toBeCloseTo(0.7, 5);
  expect(claimFactor(67)).toBe(1);
  expect(claimFactor(70)).toBeCloseTo(1.24, 5);
});

test("PIA formula applies the bend points", () => {
  // 0.9*1226 + 0.32*(5000-1226) = 1103.4 + 1207.68 = 2311.08 -> 2311.0
  expect(computePIA(5000, [1226, 7391]).pia).toBeCloseTo(2311.0, 5);
});

test("progressive tax uses bracket upper bounds and percent rates", () => {
  const brackets = buildBrackets([
    { year: "2025", file_status: "s", taxable_income: "11925", tax_rate: "10%" },
    { year: "2025", file_status: "s", taxable_income: "48475", tax_rate: "12%" },
    { year: "2025", file_status: "s", taxable_income: "", tax_rate: "22%" },
  ])["2025"].s;
  const { total, marginal } = computeTax(50000, brackets);
  // 1192.50 + 0.12*36550 + 0.22*1525
  expect(total).toBeCloseTo(1192.5 + 4386 + 335.5, 2);
  expect(marginal).toBe(0.22);
});
