from datetime import datetime, timezone

from app.models.feedback import Feedback
from app.database.database import SessionLocal

def get_feedbacks():
    db = SessionLocal()
    data = db.query(Feedback).all()
    db.close()
    return data

def create_feedback(title: str, message: str):
    db = SessionLocal()

    new_feedback = Feedback(
        title=title,
        message=message,
        status="NEW",
        created_at=datetime.now(timezone.utc),
        updated_at=datetime.now(timezone.utc)
    )

    db.add(new_feedback)
    db.commit()
    db.refresh(new_feedback)
    db.close()

    return new_feedback

def update_feadback(id: int, status: str):
    db = SessionLocal()

    feedback = db.query(Feedback).filter(Feedback.id == id).first()

    if not feedback:
        db.close()
        return None

    feedback.status = status
    feedback.updated_at = datetime.now(timezone.utc)

    db.commit()
    db.refresh(feedback)
    db.close()

    return feedback