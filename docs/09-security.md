# 9. Docker Security

## Learning goals
- Build images with a small attack surface
- Scan images for vulnerabilities
- Handle secrets correctly
- Harden containers at run time

---

## 9.1 Know the risks
- Containers share the **host kernel**. A kernel exploit can break isolation.
- By default, the container's root user **is** root on the host (unless you use user namespaces or rootless mode).
- **Anyone in the `docker` group, or with access to `/var/run/docker.sock`, effectively has root on the host.** Never mount the socket into untrusted containers.
- Images can contain vulnerable packages or malware.

---

## 9.2 Secure images

**Use minimal, trusted base images**
- Official or verified images, pinned to a version (or a digest)
- `slim`, `alpine` or `distroless`. Fewer packages means fewer vulnerabilities

**Don't run as root**
```dockerfile
RUN addgroup --system app && adduser --system --ingroup app app
USER app
```
(Many images already include a user: `node` in node images, `nobody`, and so on.)

**Use multi-stage builds** so compilers and build tools don't end up in the final image.

**Never put secrets in images**
Bad:
```dockerfile
ENV API_KEY=abc123          # visible in docker inspect
COPY .env .                 # baked into a layer forever
ARG TOKEN                   # visible in docker history
```
Good, using a BuildKit build secret (never stored in a layer):
```dockerfile
RUN --mount=type=secret,id=npmrc,target=/root/.npmrc npm ci
```
```bash
docker build --secret id=npmrc,src=$HOME/.npmrc .
```
At run time, pass secrets with environment variables from a secure store, mounted files, or Docker/Compose secrets.

---

## 9.3 Scanning images

```bash
docker scout quickview myapp:1.0
docker scout cves myapp:1.0

# Trivy (open source)
docker run --rm -v /var/run/docker.sock:/var/run/docker.sock aquasec/trivy image myapp:1.0
```
Fix findings by updating the base image, updating dependencies, or using a smaller base. Run scans in CI (topic 11).

Lint your Dockerfile:
```bash
docker run --rm -i hadolint/hadolint < Dockerfile
```

---

## 9.4 Runtime hardening

```bash
docker run -d \
  --user 1000:1000 \
  --read-only --tmpfs /tmp \
  --cap-drop ALL --cap-add NET_BIND_SERVICE \
  --security-opt no-new-privileges \
  --memory 256m --cpus 0.5 --pids-limit 100 \
  -p 127.0.0.1:8080:8080 \
  myapp:1.0
```

| Option | What it does |
|---|---|
| `--user` | Run as a non-root UID |
| `--read-only` | The root filesystem cannot be written to |
| `--cap-drop ALL` | Removes Linux capabilities; add back only what is needed |
| `--security-opt no-new-privileges` | Blocks privilege escalation through setuid binaries |
| `--memory`, `--cpus`, `--pids-limit` | Stop resource exhaustion and fork bombs |
| `127.0.0.1:` port binding | Don't expose services to the network unnecessarily |

**Avoid:** `--privileged`, `--network host`, mounting `/` or `docker.sock`, unless you truly need them and understand the risk.

The Compose equivalent:
```yaml
services:
  app:
    image: myapp:1.0
    user: "1000:1000"
    read_only: true
    tmpfs: [/tmp]
    cap_drop: [ALL]
    security_opt: ["no-new-privileges:true"]
    deploy:
      resources:
        limits: { cpus: "0.5", memory: 256M }
```

---

## 9.5 Host-level options
- **Rootless Docker**: the daemon itself runs without root
- **User namespace remapping** (`userns-remap` in daemon.json)
- Keep Docker and the host kernel updated
- Seccomp and AppArmor profiles (the defaults are on; don't disable them)

---

## Exercises
1. Run `docker run --rm alpine id`. Which user are you?
2. Add a non-root `USER` to your app's Dockerfile and check it with `docker exec <c> id`.
3. Scan your image with Docker Scout or Trivy. Switch to a slimmer base and scan again to compare.
4. Run `hadolint` on your Dockerfile and fix the warnings.
5. Run your app with `--read-only --cap-drop ALL` and fix whatever breaks.
6. Put a fake secret in `ENV` and find it with `docker inspect` and `docker history`.

## Checklist
- [ ] My images run as non-root
- [ ] I use minimal, pinned base images
- [ ] I scan images and lint Dockerfiles
- [ ] I never bake secrets into images
- [ ] I know the runtime hardening flags
