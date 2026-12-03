import { describe, expect, it } from "vitest";
import { validateCourse } from "./validation";

describe("validateCourse", () => {
  it("accepts a grade from the scale with positive ECTS", () => {
    expect(validateCourse(4.5, 5)).toBeNull();
  });

  it("rejects a grade outside the scale", () => {
    expect(validateCourse(6, 5)).not.toBeNull();
    expect(validateCourse(2.5, 5)).not.toBeNull();
  });

  it("rejects zero, negative and fractional ECTS", () => {
    expect(validateCourse(4, 0)).not.toBeNull();
    expect(validateCourse(4, -3)).not.toBeNull();
    expect(validateCourse(4, 1.5)).not.toBeNull();
  });
});
