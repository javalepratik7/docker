# 2. Docker Images

## Learning goals
- Understand what an image is and how layers work
- Understand tags, digests and registries
- Manage images with the CLI

---

## 2.1 What is an image?
An image is a **read-only template** containing a filesystem (OS files, runtime, your app) plus metadata (the default command, environment variables, exposed ports).

- **Image** = a blueprint (like a class)
- **Container** = a running instance (like an object)

You can start many containers from one image.

---

## 2.2 Layers
An image is made of **stacked read-only layers**. Each Dockerfile instruction that changes the filesystem creates a layer.

```
+----------------------------+  <- container writable layer (one per container)
| COPY app.py   (layer 4)    |
| RUN pip install (layer 3)  |
| RUN apt-get ... (layer 2)  |
| FROM python:3.12 (layer 1) |
+----------------------------+
```

Why layers matter:
- **Sharing**: ten images built on `python:3.12` store that base only once on disk.
- **Caching**: unchanged layers are reused, so builds are faster.
- **Copy-on-write**: a container gets a thin writable layer, and files are only copied up when they are modified.

```bash
docker history nginx        # see the layers and the instruction that created each one
docker image inspect nginx  # full JSON metadata (look at RootFS.Layers)
```

---

## 2.3 Image naming

```
[registry/][namespace/]repository[:tag][@digest]

nginx                         -> docker.io/library/nginx:latest
nginx:1.27-alpine             -> official image, specific tag
bitnami/redis:7.2             -> a user or organisation namespace on Docker Hub
ghcr.io/user/myapp:v1.0.0     -> a different registry (GitHub)
nginx@sha256:abc123...        -> pinned by digest (cannot change)
```

| Term | Meaning |
|---|---|
| **Tag** | A movable, human-friendly label (`1.27`, `alpine`, `latest`) |
| **Digest** | A SHA-256 of the image manifest. It is **immutable** and identifies exact content |
| **Image ID** | A local ID of the image config |

### Why `latest` is risky
`latest` is just a default tag name. It does **not** mean "newest" in any guaranteed way, and it changes over time. Pin versions (`postgres:16.4`) for reproducible builds.

---

## 2.4 Image variants
| Variant | Example | Size (approx.) | Use case |
|---|---|---|---|
| Full (Debian) | `python:3.12` | ~1 GB | Most compatible, has build tools |
| Slim | `python:3.12-slim` | ~130 MB | A good default for production |
| Alpine | `python:3.12-alpine` | ~50 MB | Smallest, but uses musl libc (can cause compatibility issues) |
| Distroless | `gcr.io/distroless/python3` | Small | No shell or package manager; most secure |

---

## 2.5 Registries
- **Docker Hub** (`docker.io`): the default public registry
- **Official images**: curated and maintained (`nginx`, `postgres`, `node`, ...)
- **Verified publisher** images: published by companies
- Others: GHCR, AWS ECR, Google Artifact Registry, Azure ACR, Harbor

---

## 2.6 Image commands

```bash
docker pull nginx:1.27-alpine        # download an image
docker images                        # list images (same as: docker image ls)
docker image ls --filter dangling=true
docker image inspect nginx:1.27-alpine
docker history nginx:1.27-alpine
docker tag nginx:1.27-alpine mynginx:v1   # add another name to the same image
docker rmi mynginx:v1                # remove an image or tag (same as: docker image rm)
docker image prune                   # remove dangling (untagged) images
docker image prune -a                # remove all images that no container uses
docker save -o nginx.tar nginx:1.27-alpine   # export to a tar file
docker load -i nginx.tar                     # import from a tar file
docker search redis                  # search Docker Hub
```

**Dangling image**: an image with no tag (`<none>:<none>`). This usually happens after a rebuild moves the tag to a new image.

---

## Exercises
1. Pull `python:3.12`, `python:3.12-slim` and `python:3.12-alpine`, then compare their sizes with `docker images`.
2. Run `docker history python:3.12-slim`. Which layer is the largest?
3. Pull `nginx:1.27` and `nginx:1.27-alpine`. Do they share any layers? (Watch the "Already exists" lines during the pull.)
4. Find the digest of an image with `docker images --digests`, then pull it by its digest.
5. Tag an image with your own name, delete the original tag, and check that the image still exists.
6. Clean up everything with `docker image prune -a`.

## Checklist
- [ ] I can explain layers and copy-on-write
- [ ] I know the difference between a tag and a digest
- [ ] I can choose between full, slim and alpine variants
- [ ] I can pull, inspect, tag and remove images
