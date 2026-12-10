FROM python:3.11-slim

WORKDIR /app

# Install deps separately so Docker can cache this layer
COPY pyproject.toml .
RUN pip install --no-cache-dir httpx icalendar flask anthropic python-dateutil gunicorn

# Copy source — modules live in /app so Python finds them via WORKDIR
COPY . .

EXPOSE 8080
# gunicorn (not the Flask dev server): 2 sync workers so one stuck request can't
# wedge the whole app; --timeout kills/respawns hung workers; --max-requests
# recycles workers to cap memory growth on the 256MB VM.
CMD ["gunicorn", "--bind", "0.0.0.0:8080", "--workers", "2", "--timeout", "60", \
     "--max-requests", "1000", "--max-requests-jitter", "100", "serving.app:app"]
