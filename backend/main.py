from fastapi import FastAPI, UploadFile, File, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, EmailStr
from passlib.context import CryptContext
from jose import jwt, JWTError
from datetime import datetime, timedelta, timezone
from fastapi import FastAPI, UploadFile, File, HTTPException, Depends
import shutil
import whisper
import os

from scam_detector import detect_scam

# Database Imports
from database.database import SessionLocal, engine, Base
from database.models import AnalysisHistory, User

Base.metadata.create_all(bind=engine)

app = FastAPI(
    title="ScamShield AI API",
    description="AI-powered scam call detection backend",
    version="1.0.0"
)
pwd_context = CryptContext(
    schemes=["pbkdf2_sha256"],
    deprecated="auto"
)

SECRET_KEY = "scamshield-super-secret-key-change-later"
ALGORITHM = "HS256"
ACCESS_TOKEN_EXPIRE_MINUTES = 60
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials

security = HTTPBearer()


def get_current_user(
    credentials: HTTPAuthorizationCredentials = Depends(security)
):

    token = credentials.credentials

    try:

        payload = jwt.decode(
            token,
            SECRET_KEY,
            algorithms=[ALGORITHM]
        )

        user_id = payload.get("sub")

        if user_id is None:
            raise HTTPException(
                status_code=401,
                detail="Invalid authentication token."
            )

        user_id = int(user_id)

    except (JWTError, ValueError):

        raise HTTPException(
            status_code=401,
            detail="Invalid or expired authentication token."
        )


    db = SessionLocal()

    try:

        user = (
            db.query(User)
            .filter(User.id == user_id)
            .first()
        )

        if user is None:
            raise HTTPException(
                status_code=401,
                detail="User not found."
            )

        return user

    finally:

        db.close()

def create_access_token(user_id: int):

    expire = datetime.now(timezone.utc) + timedelta(
        minutes=ACCESS_TOKEN_EXPIRE_MINUTES
    )

    payload = {
        "sub": str(user_id),
        "exp": expire
    }

    token = jwt.encode(
        payload,
        SECRET_KEY,
        algorithm=ALGORITHM
    )

    return token

class RegisterRequest(BaseModel):
    name: str
    email: EmailStr
    password: str
class LoginRequest(BaseModel):
    email: EmailStr
    password: str

# --------------------------------------------------
# CORS
# --------------------------------------------------

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000", "http://127.0.0.1:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


ALLOWED_EXTENSIONS = {".wav", ".mp3", ".m4a"}

MAX_FILE_SIZE = 25 * 1024 * 1024  # 25 MB


print("Loading Whisper model...")

model = whisper.load_model("base")

print("Whisper model loaded successfully!")


@app.get("/")
def home():

    return {
        "message": "ScamShield AI Backend Running"
    }

@app.post("/register")
def register_user(user: RegisterRequest):

    db = SessionLocal()

    try:
        email = user.email.lower().strip()
        name = user.name.strip()

        # Check name
        if not name:
            raise HTTPException(
                status_code=400,
                detail="Name cannot be empty."
            )

        # Check password
        if len(user.password) < 8:
            raise HTTPException(
                status_code=400,
                detail="Password must contain at least 8 characters."
            )

        # Check whether email already exists
        existing_user = (
            db.query(User)
            .filter(User.email == email)
            .first()
        )

        if existing_user is not None:
            raise HTTPException(
                status_code=400,
                detail="An account with this email already exists."
            )

        # Hash password
        hashed_password = pwd_context.hash(user.password)

        # Create user
        new_user = User(
            name=name,
            email=email,
            hashed_password=hashed_password
        )

        db.add(new_user)
        db.commit()
        db.refresh(new_user)

        return {
            "message": "Account created successfully",
            "user": {
                "id": new_user.id,
                "name": new_user.name,
                "email": new_user.email
            }
        }

    except HTTPException:
        db.rollback()
        raise

    except Exception as error:
        db.rollback()

        print("REGISTER ERROR:", error)

        raise HTTPException(
            status_code=500,
            detail="Unable to create account."
        )

    finally:
        db.close()
        
@app.post("/login")
def login_user(login: LoginRequest):

    db = SessionLocal()

    try:
        email = login.email.lower().strip()

        # Find user
        user = (
            db.query(User)
            .filter(User.email == email)
            .first()
        )

        # User does not exist
        if user is None:
            raise HTTPException(
                status_code=401,
                detail="Invalid email or password."
            )

        # Check password
        password_correct = pwd_context.verify(
            login.password,
            user.hashed_password
        )

        if not password_correct:
            raise HTTPException(
                status_code=401,
                detail="Invalid email or password."
            )

        # Login successful
        # Create JWT token
        access_token = create_access_token(user.id)

        return {
    "message": "Login successful",
    "access_token": access_token,
    "token_type": "bearer",
    "user": {
        "id": user.id,
        "name": user.name,
        "email": user.email
    }
}

    except HTTPException:
        raise

    except Exception as error:

        print("LOGIN ERROR:", error)

        raise HTTPException(
            status_code=500,
            detail="Unable to login."
        )

    finally:
        db.close()

@app.post("/upload")
async def upload_audio(
    file: UploadFile = File(...),
    current_user: User = Depends(get_current_user)
):

    # -----------------------------
    # Check filename
    # -----------------------------

    if not file.filename:

        raise HTTPException(
            status_code=400,
            detail="No file was selected."
        )


    # -----------------------------
    # Check file extension
    # -----------------------------

    extension = os.path.splitext(file.filename)[1].lower()

    if extension not in ALLOWED_EXTENSIONS:

        raise HTTPException(
            status_code=400,
            detail="Unsupported audio format. Use WAV, MP3 or M4A."
        )


    # -----------------------------
    # Read uploaded file
    # -----------------------------

    contents = await file.read()

    if not contents:

        raise HTTPException(
            status_code=400,
            detail="The uploaded audio file is empty."
        )


    # -----------------------------
    # Check file size
    # -----------------------------

    if len(contents) > MAX_FILE_SIZE:

        raise HTTPException(
            status_code=413,
            detail="Audio file is too large. Maximum size is 25 MB."
        )


    # -----------------------------
    # Create uploads directory
    # -----------------------------

    os.makedirs("uploads", exist_ok=True)


    # Prevent directory/path problems
    safe_filename = os.path.basename(file.filename)

    file_location = os.path.join(
        "uploads",
        safe_filename
    )


    # -----------------------------
    # Save file
    # -----------------------------

    try:

        with open(file_location, "wb") as buffer:
            buffer.write(contents)

    except Exception as error:

        print("File save error:", error)

        raise HTTPException(
            status_code=500,
            detail="Unable to save the uploaded audio file."
        )


    # -----------------------------
    # Whisper transcription
    # -----------------------------

    try:

        result = model.transcribe(file_location)

        transcript = result.get("text", "").strip()

    except Exception as error:

        print("Whisper transcription error:", error)

        raise HTTPException(
            status_code=500,
            detail="Audio transcription failed. Please check the audio file."
        )


    # -----------------------------
    # Check transcript
    # -----------------------------

    if not transcript:

        raise HTTPException(
            status_code=400,
            detail="No speech could be detected in this audio."
        )


    # -----------------------------
    # Scam detection
    # -----------------------------

    try:

        analysis = detect_scam(transcript)

    except Exception as error:

        print("Scam detection error:", error)

        raise HTTPException(
            status_code=500,
            detail="Scam analysis failed."
        )


    # -----------------------------
    # Save result to database
    # -----------------------------

    db = SessionLocal()

    try:

        new_record = AnalysisHistory(
            filename=safe_filename,
            transcript=transcript,
            risk_score=analysis["risk_score"],
            status=analysis["status"],
            reasons=", ".join(analysis["reasons"])
        )

        db.add(new_record)

        db.commit()

        db.refresh(new_record)

    except Exception as error:

        db.rollback()

        print("Database error:", error)

        raise HTTPException(
            status_code=500,
            detail="Unable to save analysis history."
        )

    finally:

        db.close()


    # -----------------------------
    # Response
    # -----------------------------

    return {
        "message": "File analyzed successfully",
        "filename": safe_filename,
        "transcript": transcript,
        "risk_score": analysis["risk_score"],
        "status": analysis["status"],
        "reasons": analysis["reasons"]
    }


@app.get("/history")
def get_history(
    current_user: User = Depends(get_current_user)
):

    db = SessionLocal()

    try:

        records = (
            db.query(AnalysisHistory)
            .order_by(AnalysisHistory.id.desc())
            .all()
        )

        history = []

        for record in records:

            history.append({
                "id": record.id,
                "file": record.filename,
                "risk": record.risk_score,
                "status": record.status,
                "date": record.created_at.strftime("%d %b %Y")
            })

        return history

    finally:

        db.close()


# --------------------------------------------------
# SINGLE REPORT
# --------------------------------------------------

@app.get("/history/{record_id}")
def get_report(record_id: int):

    db = SessionLocal()

    try:

        record = (
            db.query(AnalysisHistory)
            .filter(AnalysisHistory.id == record_id)
            .first()
        )

        if record is None:

            raise HTTPException(
                status_code=404,
                detail="Report not found."
            )

        return {
            "id": record.id,
            "filename": record.filename,
            "transcript": record.transcript,
            "risk_score": record.risk_score,
            "status": record.status,
            "reasons": record.reasons.split(", "),
            "date": record.created_at.strftime("%d %b %Y")
        }

    finally:

        db.close()


# --------------------------------------------------
# DASHBOARD
# --------------------------------------------------
@app.get("/dashboard")
def dashboard_stats(
    current_user: User = Depends(get_current_user)
):

    db = SessionLocal()

    try:

        records = db.query(AnalysisHistory).all()

        total_calls = len(records)

        scam_calls = len([
            record
            for record in records
            if record.status == "Likely Scam"
        ])

        safe_calls = len([
            record
            for record in records
            if record.status == "Safe"
        ])

        average_risk = (
            round(
                sum(record.risk_score for record in records)
                / total_calls
            )
            if total_calls > 0
            else 0
        )

        return {
            "total_calls": total_calls,
            "scam_calls": scam_calls,
            "safe_calls": safe_calls,
            "average_risk": average_risk
        }

    finally:

        db.close()


# --------------------------------------------------
# RECENT ACTIVITY
# --------------------------------------------------

@app.get("/recent")
def recent_activity(
    current_user: User = Depends(get_current_user)
):

    db = SessionLocal()

    try:

        records = (
            db.query(AnalysisHistory)
            .order_by(AnalysisHistory.id.desc())
            .limit(5)
            .all()
        )

        return [
            {
                "id": record.id,
                "file": record.filename,
                "risk": record.risk_score,
                "status": record.status
            }
            for record in records
        ]

    finally:

        db.close()