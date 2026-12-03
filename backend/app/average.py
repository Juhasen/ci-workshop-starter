ALLOWED_GRADES = (2.0, 3.0, 3.5, 4.0, 4.5, 5.0)


def weighted_average(courses: list[tuple[float, int]]) -> float:
    """Return the ECTS-weighted average of (grade, ects) pairs, rounded to 2 places."""
    total_points = sum(grade * ects for grade, ects in courses)
    total_ects = sum(ects for _, ects in courses)
    return round(total_points / total_ects, 2)
