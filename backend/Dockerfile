FROM oven/bun:latest

WORKDIR /app

RUN apt-get update && apt-get install -y postgresql-client wget && \
    apt-get clean && rm -rf /var/lib/apt/lists/*

COPY package.json bun.lockb* ./
COPY prisma ./prisma/

RUN bun install --frozen-lockfile

RUN bunx prisma generate

COPY . .

RUN chmod +x /app/entrypoint.sh

EXPOSE 3000

CMD ["/app/entrypoint.sh"]