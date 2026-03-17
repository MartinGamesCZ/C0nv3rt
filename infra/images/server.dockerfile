FROM debian:bookworm-slim

# Install apt dependencies
RUN apt-get update && \
    apt-get install -y \
      unzip \
      curl \
      procps 

# Install bun
RUN curl -fsSL https://bun.sh/install | bash
ENV PATH="/root/.bun/bin:${PATH}"

WORKDIR /app
COPY . /app

RUN bun install