# 4. Dockerfile: Building Your Own Images

## Learning goals
- Write Dockerfiles with every common instruction
- Understand CMD vs ENTRYPOINT
- Make builds fast (caching) and images small (multi-stage builds)

---

## 4.1 A first Dockerfile (a Node.js example)

```dockerfile
FROM node:22-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci --omit=dev
COPY . .
EXPOSE 3000
CMD ["node", "server.js"]
```

```bash
docker build -t myapp:1.0 .      # "." is the build context
docker run -d -p 3000:3000 myapp:1.0
```

**Build context**: the folder sent to the builder. Only files in the context can be copied with `COPY`.

---

## 4.2 Instructions reference

| Instruction | Purpose | Example |
|---|---|---|
| `FROM` | The base image (must come first) | `FROM python:3.12-slim` |
| `WORKDIR` | Set the working directory (created if missing) | `WORKDIR /app` |
| `COPY` | Copy files from the context into the image | `COPY src/ ./src/` |
| `ADD` | Like COPY, but also extracts tar files and fetches URLs. **Prefer COPY** | `ADD app.tar.gz /opt/` |
| `RUN` | Run a command at **build** time (creates a layer) | `RUN apt-get update && apt-get install -y curl` |
| `CMD` | The default command at **run** time (can be overridden) | `CMD ["python", "app.py"]` |
| `ENTRYPOINT` | The fixed executable at run time | `ENTRYPOINT ["python"]` |
| `ENV` | An environment variable (at build **and** run time) | `ENV NODE_ENV=production` |
| `ARG` | A build-time variable only | `ARG VERSION=1.0` |
| `EXPOSE` | Documents a port. It does **not** publish it | `EXPOSE 8080` |
| `USER` | The user to run as | `USER appuser` |
| `HEALTHCHECK` | A command that checks whether the container is healthy | see below |
| `LABEL` | Metadata | `LABEL org.opencontainers.image.source=...` |
| `VOLUME` | Declares a mount point | `VOLUME /data` |

### CMD vs ENTRYPOINT

```dockerfile
ENTRYPOINT ["ping"]
CMD ["localhost"]
```
- `docker run img` runs `ping localhost`
- `docker run img google.com` runs `ping google.com` (the arguments replace CMD)
- `docker run --entrypoint sh img` overrides ENTRYPOINT

**Exec form vs shell form**
- Exec form `CMD ["node", "server.js"]` is **preferred**. Your app runs as PID 1 and receives signals (graceful shutdown works).
- Shell form `CMD node server.js` runs as `/bin/sh -c "node server.js"`, so signals go to the shell, not to your app.

### ARG vs ENV
```dockerfile
ARG APP_VERSION=1.0          # docker build --build-arg APP_VERSION=2.0 .
ENV APP_VERSION=$APP_VERSION # keep it available at run time
```
> Never pass secrets in ARG or ENV. They can be seen in `docker history` and `docker inspect`. See topic 9.

### HEALTHCHECK
```dockerfile
HEALTHCHECK --interval=30s --timeout=3s --retries=3 \
  CMD wget -qO- http://localhost:3000/health || exit 1
```
`docker ps` then shows the status as `(healthy)` or `(unhealthy)`.

---

## 4.3 `.dockerignore`
This keeps files out of the build context. It makes builds faster and smaller, and stops secrets leaking into the image.

```
node_modules
.git
.env
*.log
Dockerfile
docker-compose*.yml
dist
```

---

## 4.4 Layer caching: order matters
Docker reuses a cached layer as long as that instruction and its inputs haven't changed. **Once one layer changes, every layer after it is rebuilt.**

Bad: any code change re-installs every dependency
```dockerfile
COPY . .
RUN npm ci
```
Good: dependencies are only re-installed when package*.json changes
```dockerfile
COPY package*.json ./
RUN npm ci
COPY . .
```

Rules:
1. Put the things that change least at the top.
2. Combine related `RUN` commands and clean up in the **same** layer:
   ```dockerfile
   RUN apt-get update && apt-get install -y --no-install-recommends curl \
       && rm -rf /var/lib/apt/lists/*
   ```
3. Use `docker build --no-cache` to force a full rebuild.

---

## 4.5 Multi-stage builds
Build in one stage and copy only the output into a small final image.

```dockerfile
# ---- build stage ----
FROM node:22-alpine AS build
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

# ---- runtime stage ----
FROM node:22-alpine
WORKDIR /app
ENV NODE_ENV=production
COPY package*.json ./
RUN npm ci --omit=dev
COPY --from=build /app/dist ./dist
USER node
EXPOSE 3000
CMD ["node", "dist/server.js"]
```

A Go example (the final image is a few MB):
```dockerfile
FROM golang:1.23 AS build
WORKDIR /src
COPY . .
RUN CGO_ENABLED=0 go build -o /app

FROM gcr.io/distroless/static
COPY --from=build /app /app
ENTRYPOINT ["/app"]
```

Build only one stage with `docker build --target build .`

---

## 4.6 A Python example

```dockerfile
FROM python:3.12-slim
ENV PYTHONDONTWRITEBYTECODE=1 PYTHONUNBUFFERED=1
WORKDIR /app
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt
COPY . .
RUN useradd -m appuser
USER appuser
EXPOSE 8000
CMD ["gunicorn", "-b", "0.0.0.0:8000", "app:app"]
```
> Bind to `0.0.0.0`, not `127.0.0.1`. Otherwise the app cannot be reached from outside the container.

---

## 4.7 Best practices summary
- Pin base image versions (`node:22.11-alpine`, not `node`)
- Use slim, alpine or distroless bases
- Use multi-stage builds
- Order instructions for caching; use `.dockerignore`
- Run as a non-root `USER`
- Use the exec form for `CMD` and `ENTRYPOINT`
- One main process per container
- Don't store secrets in the image

---

## Exercises
1. Write a Dockerfile for a "hello world" Flask or Express app, then build and run it.
2. Change one line of code and rebuild. Which steps were `CACHED`?
3. Move `COPY . .` before the dependency install, rebuild after a code change, and compare build times.
4. Convert it to a multi-stage build and compare the image sizes.
5. Try `ENTRYPOINT` + `CMD` with `ping` and override each of them.
6. Add a `HEALTHCHECK` and watch `docker ps`.

## Checklist
- [ ] I can write a Dockerfile from scratch
- [ ] I know the difference between CMD and ENTRYPOINT, and between the exec and shell forms
- [ ] I order layers for caching and use .dockerignore
- [ ] I can write a multi-stage build
