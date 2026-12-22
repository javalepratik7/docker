# 11. Advanced Topics

## Learning goals
- Use BuildKit features and buildx
- Build multi-platform images
- Automate builds in CI/CD
- Understand orchestration (Swarm and Kubernetes)

---

## 11.1 BuildKit
BuildKit is the default builder in modern Docker. Useful features:

**Cache mounts** keep package caches between builds:
```dockerfile
# syntax=docker/dockerfile:1
FROM python:3.12-slim
WORKDIR /app
COPY requirements.txt .
RUN --mount=type=cache,target=/root/.cache/pip pip install -r requirements.txt
COPY . .
```

**Secret mounts** (see topic 9):
```dockerfile
RUN --mount=type=secret,id=token,env=TOKEN ./fetch-private-deps.sh
```

**SSH forwarding** for cloning private repositories:
```dockerfile
RUN --mount=type=ssh git clone git@github.com:org/private.git
```
```bash
docker build --ssh default .
```

**Heredocs** in a Dockerfile:
```dockerfile
RUN <<EOF
apt-get update
apt-get install -y curl
rm -rf /var/lib/apt/lists/*
EOF
```

---

## 11.2 buildx and multi-platform images
Build one image tag that works on both `amd64` (Intel/AMD) and `arm64` (Apple Silicon, Raspberry Pi, AWS Graviton).

```bash
docker buildx ls
docker buildx create --name multi --use
docker run --privileged --rm tonistiigi/binfmt --install all   # QEMU emulation (once)

docker buildx build \
  --platform linux/amd64,linux/arm64 \
  -t user/myapp:1.0.0 \
  --push .
```
The registry stores a **manifest list**, and each machine pulls the build for its own architecture.

Cache options for CI:
```bash
--cache-from type=registry,ref=user/myapp:buildcache \
--cache-to   type=registry,ref=user/myapp:buildcache,mode=max
```

---

## 11.3 Docker in CI/CD (GitHub Actions)

```yaml
# .github/workflows/docker.yml
name: docker
on:
  push:
    branches: [main]
    tags: ["v*"]

jobs:
  build:
    runs-on: ubuntu-latest
    permissions:
      contents: read
      packages: write
    steps:
      - uses: actions/checkout@v4
      - uses: docker/setup-qemu-action@v3
      - uses: docker/setup-buildx-action@v3
      - uses: docker/login-action@v3
        with:
          registry: ghcr.io
          username: ${{ github.actor }}
          password: ${{ secrets.GITHUB_TOKEN }}
      - id: meta
        uses: docker/metadata-action@v5
        with:
          images: ghcr.io/${{ github.repository }}
          tags: |
            type=semver,pattern={{version}}
            type=sha
            type=raw,value=latest,enable={{is_default_branch}}
      - uses: docker/build-push-action@v6
        with:
          context: .
          platforms: linux/amd64,linux/arm64
          push: true
          tags: ${{ steps.meta.outputs.tags }}
          labels: ${{ steps.meta.outputs.labels }}
          cache-from: type=gha
          cache-to: type=gha,mode=max
```
Add a scan step (Trivy or Docker Scout) before pushing, and fail the build on critical CVEs.

---

## 11.4 Docker Swarm (built-in orchestration)
```bash
docker swarm init
docker service create --name web --replicas 3 -p 80:80 nginx
docker service ls
docker service scale web=5
docker service update --image nginx:1.27 web     # rolling update
docker stack deploy -c compose.yaml mystack      # deploy a compose file
docker swarm leave --force
```
Swarm is simple and good for learning orchestration ideas (services, replicas, rolling updates, overlay networks, secrets). In industry, **Kubernetes** is the standard.

---

## 11.5 From Docker to Kubernetes

| Docker / Compose | Kubernetes |
|---|---|
| Container | Container inside a **Pod** |
| `docker run` | Pod / **Deployment** |
| Compose service with replicas | Deployment + ReplicaSet |
| Published port / network | **Service** / Ingress |
| Volume | PersistentVolume / PersistentVolumeClaim |
| `.env` / secrets | ConfigMap / Secret |
| `compose.yaml` | YAML manifests / Helm charts |

Kubernetes uses containerd (not dockerd) as its runtime, but **images built with Docker work everywhere**. They follow the OCI standard.

---

## 11.6 Other useful tools
- **Docker Scout**: image analysis and CVE tracking
- **dive**: explore image layers and wasted space (`dive myapp:1.0`)
- **Testcontainers**: start real databases in integration tests
- **Dev Containers**: a VS Code development environment inside Docker
- **Podman**: a daemonless, Docker-compatible alternative

---

## What to learn next
1. Kubernetes basics (minikube or kind locally)
2. Helm
3. A cloud container service (AWS ECS/EKS, GCP Cloud Run/GKE)
4. Observability: Prometheus, Grafana, centralised logging

---

## Exercises
1. Add cache mounts to your Dockerfile and compare rebuild times.
2. Build a multi-platform image with buildx and check it with `docker buildx imagetools inspect`.
3. Set up the GitHub Actions workflow above for your app.
4. Start a Swarm, deploy your compose stack with 3 replicas, and do a rolling update.
5. Explore your image with `dive` and remove the wasted space.

## Checklist
- [ ] I use BuildKit cache and secret mounts
- [ ] I can build multi-platform images
- [ ] My images are built, scanned and pushed by CI
- [ ] I understand how Docker concepts map to Kubernetes
