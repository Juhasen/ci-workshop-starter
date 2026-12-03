from app.average import weighted_average


def test_single_course_returns_its_grade():
    assert weighted_average([(4.5, 5)]) == 4.5


def test_courses_are_weighted_by_ects():
    # (5 * 6 + 3 * 2) / (6 + 2) = 36 / 8 = 4.5
    assert weighted_average([(5.0, 6), (3.0, 2)]) == 4.5


def test_result_is_rounded_to_two_places():
    # (4 * 1 + 5 * 2) / 3 = 4.666...
    assert weighted_average([(4.0, 1), (5.0, 2)]) == 4.67
