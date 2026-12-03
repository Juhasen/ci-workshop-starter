import os

from fastapi import FastAPI
from pydantic import BaseModel, Field, field_validator

from app.average import ALLOWED_GRADES, weighted_average

app = FastAPI(title="Kalkulator średniej ważonej")


class Course(BaseModel):
    grade: float
    ects: int = Field(gt=0)

    @field_validator("grade")
    @classmethod
    def grade_on_scale(cls, value: float) -> float:
        if value not in ALLOWED_GRADES:
            raise ValueError(f"Ocena musi należeć do skali {ALLOWED_GRADES}")
        return value


class AverageRequest(BaseModel):
    courses: list[Course] = Field(min_length=1)


class AverageResponse(BaseModel):
    average: float


@app.post("/api/average")
def average(request: AverageRequest) -> AverageResponse:
    count = len(request.courses)
    pairs = [(course.grade, course.ects) for course in request.courses]
    return AverageResponse(average=weighted_average(pairs))
