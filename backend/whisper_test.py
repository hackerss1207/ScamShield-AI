import whisper

print("Loading model...")

model = whisper.load_model("base")

print("Model loaded.")

result = model.transcribe("uploads/scam_call_conversation.wav")

print("\nTranscript:")
print(result["text"])