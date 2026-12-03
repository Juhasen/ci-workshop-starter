from fastapi.testclient import TestClient

from app.main import app

client = TestClient(app)


def test_returns_weighted_average():
    response = client.post(
        "/api/average",
        json={"courses": [{"grade": 5, "ects": 6}, {"grade": 3, "ects": 2}]},
    )
    assert response.status_code == 200
    assert response.json() == {"average": 4.5}


def test_rejects_empty_list():
    response = client.post("/api/average", json={"courses": []})
    assert response.status_code == 422


def test_rejects_grade_outside_scale():
    response = client.post("/api/average", json={"courses": [{"grade": 6, "ects": 5}]})
    assert response.status_code == 422


def test_rejects_non_positive_ects():
    response = client.post("/api/average", json={"courses": [{"grade": 4, "ects": 0}]})
    assert response.status_code == 422
