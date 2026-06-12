from enum import Enum
from pydantic import BaseModel

class StatusEnum(str, Enum):
    NEW = "NEW"
    IN_REVIEW = "IN_REVIEW"
    RESOLVED = "RESOLVED"

class FeedbackCreate(BaseModel):
    title: str
    message: str

class FeedbackUpdate(BaseModel):
    id: int
    status: StatusEnum