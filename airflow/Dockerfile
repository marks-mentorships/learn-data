# Dockerfile for the learn-local container.
#
# This container is used by LocalVerifier to run pytest inside an isolated
# environment. It is NOT the container for your course's tool (Airflow, dbt, etc.)
# — add that as a separate service in docker-compose.yml.
#
# When forking: add your course-specific Python dependencies below.

FROM python:3.11-slim

WORKDIR /workspace

# System dependencies (add more if your course needs them)
RUN apt-get update && apt-get install -y --no-install-recommends \
    git \
    && rm -rf /var/lib/apt/lists/*

# Python dependencies
# Replace / extend this list with what your course exercises actually need.
COPY pyproject.toml .
RUN pip install --no-cache-dir pytest pyyaml rich typer \
    # && pip install apache-airflow  \  # ← uncomment for airflow-learn
    # && pip install dbt-core dbt-postgres  \  # ← uncomment for dbt-learn
    && true

ENV PYTHONPATH=/workspace
ENV COURSE_ROOT=/workspace

# The container stays alive so `docker exec` can run pytest on demand.
CMD ["sleep", "infinity"]
