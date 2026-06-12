from fastapi import APIRouter

from app.schemas.feedback import FeedbackCreate, FeedbackUpdate
from app.services.feedback_service import create_feedback, get_feedbacks, update_feadback

router = APIRouter()

@router.get("/feedbacks")
def get():
    return get_feedbacks()

@router.post("/feedbacks/create")
def create(feedback: FeedbackCreate):
    result = create_feedback(
        title=feedback.title,
        message=feedback.message
    )

    return result

@router.patch("/feedbacks/update")
def update(feadback: FeedbackUpdate):
    result = update_feadback(
        id=feadback.id,
        status=feadback.status
    )

    if not result:
        return { "error": "Feedback not found." }

    return result