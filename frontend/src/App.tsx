import { useState } from "react";
import { ALLOWED_GRADES, validateCourse } from "./validation";

type Course = { grade: number; ects: number };

export function App() {
  const [courses, setCourses] = useState<Course[]>([{ grade: 5, ects: 5 }]);
  const [result, setResult] = useState<string | null>(null);

  const errors = courses.map((c) => validateCourse(c.grade, c.ects));
  const hasErrors = errors.some((e) => e !== null);

  function update(index: number, field: keyof Course, value: number) {
    setCourses(courses.map((c, i) => (i === index ? { ...c, [field]: value } : c)));
    setResult(null);
  }

  async function calculate() {
    const response = await fetch("/api/average", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ courses }),
    });
    if (!response.ok) {
      setResult("Błąd serwera: sprawdź dane");
      return;
    }
    const data: { average: number } = await response.json();
    setResult(`Średnia ważona: ${data.average.toFixed(2)}`);
  }

  return (
    <main style={{ fontFamily: "system-ui", maxWidth: 480, margin: "2rem auto" }}>
      <h1>Kalkulator średniej ważonej</h1>
      {courses.map((course, i) => (
        <div key={i} style={{ marginBottom: "0.5rem" }}>
          <label>
            Ocena{" "}
            <select value={course.grade} onChange={(e) => update(i, "grade", Number(e.target.value))}>
              {ALLOWED_GRADES.map((g) => (
                <option key={g} value={g}>
                  {g}
                </option>
              ))}
            </select>
          </label>{" "}
          <label>
            ECTS{" "}
            <input
              type="number"
              min={1}
              value={course.ects}
              onChange={(e) => update(i, "ects", Number(e.target.value))}
              style={{ width: "4rem" }}
            />
          </label>
          {errors[i] && <div style={{ color: "crimson" }}>{errors[i]}</div>}
        </div>
      ))}
      <button onClick={() => setCourses([...courses, { grade: 5, ects: 5 }])}>Dodaj przedmiot</button>{" "}
      <button onClick={calculate} disabled={hasErrors}>
        Oblicz
      </button>
      {result && <p>{result}</p>}
    </main>
  );
}
