from sqlalchemy import Column, Integer, String, Text, DateTime
from datetime import datetime

from database.database import Base


# -----------------------------------------
# USER MODEL
# -----------------------------------------

class User(Base):
    __tablename__ = "users"

    id = Column(
        Integer,
        primary_key=True,
        index=True
    )

    name = Column(
        String,
        nullable=False
    )

    email = Column(
        String,
        unique=True,
        index=True,
        nullable=False
    )

    hashed_password = Column(
        String,
        nullable=False
    )

    created_at = Column(
        DateTime,
        default=datetime.utcnow
    )


# -----------------------------------------
# ANALYSIS HISTORY MODEL
# -----------------------------------------

class AnalysisHistory(Base):
    __tablename__ = "analysis_history"

    id = Column(
        Integer,
        primary_key=True,
        index=True
    )

    filename = Column(
        String,
        nullable=False
    )

    transcript = Column(
        Text,
        nullable=False
    )

    risk_score = Column(
        Integer,
        nullable=False
    )

    status = Column(
        String,
        nullable=False
    )

    reasons = Column(
        Text,
        nullable=False
    )

    created_at = Column(
        DateTime,
        default=datetime.utcnow
    )