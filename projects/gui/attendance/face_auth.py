"""
تأیید یک‌به‌یک چهره برای پروژه آموزشی حاضری.
فقط الگوی عددی محلی ذخیره می‌شود؛ تصاویر خام ذخیره نمی‌شوند.
"""
import hashlib
from pathlib import Path

import cv2
import numpy as np

DATA_DIR = Path(__file__).resolve().parent / "data" / "face_templates"
DATA_DIR.mkdir(parents=True, exist_ok=True)
CASCADE_PATH = Path(cv2.data.haarcascades) / "haarcascade_frontalface_default.xml"
SAMPLES_REQUIRED = 24
CONFIDENCE_LIMIT = 65.0


def _model_path(employee_code):
    """تعیین نام فایل الگوی محلی بدون قراردادن کد کارمند در نام فایل."""
    safe_name = hashlib.sha256(employee_code.encode("utf-8")).hexdigest()
    return DATA_DIR / f"{safe_name}.yml"


def _capture_samples():
    """گرفتن نمونه‌های موقت از یک چهره؛ تصویرها در دیسک ذخیره نمی‌شوند."""
    cascade = cv2.CascadeClassifier(str(CASCADE_PATH))
    if cascade.empty():
        raise RuntimeError("فایل تشخیص چهره OpenCV بارگذاری نشد.")
    camera = cv2.VideoCapture(0)
    if not camera.isOpened():
        raise RuntimeError("دوربین در دسترس نیست.")
    samples = []
    frame_number = 0
    try:
        while len(samples) < SAMPLES_REQUIRED:
            ok, frame = camera.read()
            if not ok:
                raise RuntimeError("دریافت تصویر از دوربین ناموفق بود.")
            gray = cv2.cvtColor(frame, cv2.COLOR_BGR2GRAY)
            faces = cascade.detectMultiScale(gray, scaleFactor=1.2, minNeighbors=5, minSize=(90, 90))
            preview = frame.copy()
            for x, y, w, h in faces:
                cv2.rectangle(preview, (x, y), (x + w, y + h), (40, 190, 90), 2)
            cv2.putText(preview, f"Samples: {len(samples)}/{SAMPLES_REQUIRED} | Q: quit",
                        (12, 28), cv2.FONT_HERSHEY_SIMPLEX, 0.6, (255, 255, 255), 2)
            cv2.imshow("Face enrollment - local only", preview)
            if len(faces) == 1 and frame_number % 3 == 0:
                x, y, w, h = faces[0]
                crop = gray[y:y + h, x:x + w]
                samples.append(cv2.resize(crop, (160, 160)))
            frame_number += 1
            if cv2.waitKey(1) & 0xFF == ord("q"):
                raise RuntimeError("ثبت چهره توسط کاربر لغو شد.")
    finally:
        camera.release()
        cv2.destroyAllWindows()
    return samples


def enroll_employee(employee_code):
    """ساخت و ذخیره الگوی عددی چهره برای کارمند انتخاب‌شده."""
    samples = _capture_samples()
    recognizer = cv2.face.LBPHFaceRecognizer_create()
    labels = np.ones(len(samples), dtype=np.int32)
    recognizer.train(samples, labels)
    recognizer.save(str(_model_path(employee_code)))


def verify_employee(employee_code):
    """مقایسه زنده با الگوی همان کارمند؛ این تابع جست‌وجوی جمعیتی نمی‌کند."""
    model_path = _model_path(employee_code)
    if not model_path.exists():
        raise RuntimeError("برای این کارمند الگوی چهره‌ای ثبت نشده است.")
    recognizer = cv2.face.LBPHFaceRecognizer_create()
    recognizer.read(str(model_path))
    cascade = cv2.CascadeClassifier(str(CASCADE_PATH))
    camera = cv2.VideoCapture(0)
    if not camera.isOpened():
        raise RuntimeError("دوربین در دسترس نیست.")
    scores = []
    frame_number = 0
    try:
        while frame_number < 90 and len(scores) < 5:
            ok, frame = camera.read()
            if not ok:
                break
            gray = cv2.cvtColor(frame, cv2.COLOR_BGR2GRAY)
            faces = cascade.detectMultiScale(gray, 1.2, 5, minSize=(90, 90))
            if len(faces) == 1:
                x, y, w, h = faces[0]
                crop = cv2.resize(gray[y:y + h, x:x + w], (160, 160))
                label, confidence = recognizer.predict(crop)
                if label == 1:
                    scores.append(float(confidence))
            cv2.imshow("Face verification - local only", frame)
            if cv2.waitKey(1) & 0xFF == ord("q"):
                break
            frame_number += 1
    finally:
        camera.release()
        cv2.destroyAllWindows()
    return len(scores) >= 3 and float(np.median(scores)) <= CONFIDENCE_LIMIT


def delete_employee(employee_code):
    """حذف فایل الگوی بیومتریک کارمند از حافظه محلی."""
    path = _model_path(employee_code)
    if path.exists():
        path.unlink()
        return True
    return False
