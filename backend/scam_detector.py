def detect_scam(text):

    text = text.lower()

    keywords = {
        "otp": 30,
        "bank account": 25,
        "verification": 20,
        "upi": 25,
        "payment": 20,
        "urgent": 15,
        "immediately": 15,
        "reward": 20,
        "lottery": 30,
        "click link": 20,
        "account blocked": 30
    }

    score = 0
    reasons = []

    for keyword, points in keywords.items():

        if keyword in text:

            score += points
            reasons.append(f"{keyword} detected")

    score = min(score, 100)

    if score >= 70:
        status = "Likely Scam"
    elif score >= 40:
        status = "Suspicious"
    else:
        status = "Low Risk"

    return {
        "risk_score": score,
        "status": status,
        "reasons": reasons
    }