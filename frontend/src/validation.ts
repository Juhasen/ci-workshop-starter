export const ALLOWED_GRADES = [2, 3, 3.5, 4, 4.5, 5];

/** Returns an error message for an invalid course row, or null when the row is valid. */
export function validateCourse(grade: number, ects: number): string | null {
  if (!ALLOWED_GRADES.includes(grade)) {
    return `Ocena musi być jedną z: ${ALLOWED_GRADES.join(", ")}`;
  }
  if (!Number.isInteger(ects) || ects <= 0) {
    return "ECTS musi być dodatnią liczbą całkowitą";
  }
  return null;
}
