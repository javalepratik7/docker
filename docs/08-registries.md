# 8. Registries and Sharing Images

## Learning goals
- Understand registries and how images are named
- Push and pull your own images
- Use a good versioning strategy
- Run a private registry

---

## 8.1 What is a registry?
A **registry** is a server that stores images. A **repository** is a collection of tags for one image inside a registry.

```
registry          namespace   repository   tag
docker.io       / pratik    / myapp      : 1.0.0
ghcr.io         / org       / api        : sha-3f2a1b
123456789.dkr.ecr.ap-south-1.amazonaws.com/myapp:1.0.0
```

| Registry | Notes |
|---|---|
| Docker Hub | The default; free public repositories; pull rate limits for anonymous users |
| GitHub Container Registry (ghcr.io) | Integrates with GitHub Actions |
| AWS ECR / Google Artifact Registry / Azure ACR | Cloud provider registries |
| Harbor | Self-hosted, enterprise features (scanning, RBAC) |

---

## 8.2 Pushing to Docker Hub

```bash
docker login                                 # use an access token, not your password
docker build -t myapp:1.0.0 .
docker tag myapp:1.0.0 <dockerhub-username>/myapp:1.0.0
docker push <dockerhub-username>/myapp:1.0.0
```
Pull it anywhere with:
```bash
docker pull <dockerhub-username>/myapp:1.0.0
```

### GHCR
```bash
echo $GITHUB_TOKEN | docker login ghcr.io -u <github-username> --password-stdin
docker tag myapp:1.0.0 ghcr.io/<github-username>/myapp:1.0.0
docker push ghcr.io/<github-username>/myapp:1.0.0
```

---

## 8.3 Tagging and versioning strategy
One image can have **many tags**. A common approach:

```bash
docker tag myapp user/myapp:1.4.2     # exact version (immutable by convention)
docker tag myapp user/myapp:1.4       # latest patch of 1.4
docker tag myapp user/myapp:1         # latest minor of 1
docker tag myapp user/myapp:latest
docker tag myapp user/myapp:sha-3f2a1b  # git commit, for traceability
```
- Deploy using **specific** versions or digests, never `latest`.
- Never re-push a different image under the same version tag.

---

## 8.4 A local private registry

```bash
docker run -d -p 5000:5000 --name registry -v regdata:/var/lib/registry registry:2
docker tag myapp:1.0.0 localhost:5000/myapp:1.0.0
docker push localhost:5000/myapp:1.0.0
curl http://localhost:5000/v2/_catalog
```
> Registries on hosts other than localhost need TLS, or an `insecure-registries` entry in `/etc/docker/daemon.json` (only for testing).

---

## 8.5 Moving images without a registry
```bash
docker save myapp:1.0.0 | gzip > myapp.tar.gz
# copy the file to another machine, then:
gunzip -c myapp.tar.gz | docker load
```

---

## Exercises
1. Create a Docker Hub account and an access token, then run `docker login`.
2. Push the app image from topic 4 with tags `1.0.0` and `latest`.
3. Delete it locally, then pull and run it from Docker Hub.
4. Run a local `registry:2`, push to it, and list its catalog.
5. Save and load an image with a tar file.

## Checklist
- [ ] I understand the full image name format
- [ ] I can log in, tag, push and pull
- [ ] I follow a version-tag strategy
- [ ] I can run a local registry
