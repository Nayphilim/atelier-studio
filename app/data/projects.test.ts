import { describe, expect, it } from "vitest";
import { projects, projectImg, projectNo } from "./projects";

describe("projects data", () => {
  it("has eight projects", () => {
    expect(projects).toHaveLength(8);
  });
  it("maps ids to local image paths", () => {
    expect(projectImg("w2")).toBe("/img/w2.webp");
  });
  it("numbers projects from 01", () => {
    expect(projectNo("w1")).toBe("01");
    expect(projectNo("w8")).toBe("08");
  });
});
