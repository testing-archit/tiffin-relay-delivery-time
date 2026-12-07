# MP098 prediction service  ->  docker build -t mp098-api:1.0 .
FROM python:3.15-slim

WORKDIR /app

# unbuffered logs reach Docker/Promtail immediately; no .pyc clutter in the image
ENV PYTHONUNBUFFERED=1 \
    PYTHONDONTWRITEBYTECODE=1 \
    PIP_NO_CACHE_DIR=1 \
    PIP_DISABLE_PIP_VERSION_CHECK=1

# libraries first: cached layer
COPY requirements-api.txt .
RUN pip install -r requirements-api.txt

# code and the exported @champion model
COPY app/ app/
COPY models/model.joblib models/model.joblib

RUN useradd --create-home appuser
USER appuser

# commit the image was built from; /health reports it so CD can verify a rollout
ARG GIT_SHA=dev
ENV GIT_SHA=$GIT_SHA
LABEL org.opencontainers.image.source="https://github.com/testing-archit/tiffin-relay-delivery-time" \
      org.opencontainers.image.title="mp098-api" \
      org.opencontainers.image.description="MP098 tiffin relay delivery-time prediction service" \
      org.opencontainers.image.revision=$GIT_SHA \
      org.opencontainers.image.version="1.0"

EXPOSE 8000

# docker/compose and Kubernetes both see a broken model load as unhealthy
HEALTHCHECK --interval=15s --timeout=5s --start-period=20s --retries=3 \
  CMD ["python", "-c", "import urllib.request; urllib.request.urlopen('http://localhost:8000/health')"]

CMD ["uvicorn", "app.main:app", "--host", "0.0.0.0", "--port", "8000"]
