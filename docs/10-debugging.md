# 10. Debugging and Maintenance

## Learning goals
- Find out why a container fails
- Monitor resource usage
- Keep disk usage under control

---

## 10.1 The debugging toolkit

```bash
docker ps -a                         # is it running? what is the status / exit code?
docker logs --tail 200 -f <c>        # what did the app say?
docker logs --since 10m <c>
docker inspect <c>                   # config, state, mounts, network, env
docker inspect -f '{{.State.Status}} {{.State.ExitCode}} {{.State.OOMKilled}} {{.State.Error}}' <c>
docker inspect -f '{{json .State.Health}}' <c>   # healthcheck results
docker exec -it <c> sh               # look around inside
docker top <c>                       # processes
docker stats                         # live CPU, memory, network and disk I/O
docker diff <c>                      # changed files
docker events                        # live stream of daemon events (start, die, oom, ...)
docker port <c>
```

---

## 10.2 A systematic approach

```
Container won't start or keeps restarting?
 1. docker ps -a                -> status and exit code
 2. docker logs <c>             -> the error message
 3. docker inspect <c>          -> wrong env, command or mount?
 4. Exit code 137 + OOMKilled   -> raise the memory limit or fix a leak
 5. Exit code 127               -> wrong command or binary missing from the image
 6. Exits straight away with code 0 -> the main process finished (e.g. a background daemon, or no foreground process)

Can't reach the app?
 1. docker port <c>             -> is the port published?
 2. Is the app listening on 0.0.0.0 (not 127.0.0.1) inside the container?
 3. Is the right container port mapped? (-p host:CONTAINER)
 4. Host firewall / something else already using the port?  ss -tlnp | grep 8080

Containers can't talk to each other?
 1. Are they on the same user-defined network?   docker network inspect <net>
 2. Are you using the service or container name as the hostname?
 3. Are you using the container port (not the published host port)?
 4. Test with netshoot: dig, curl, nc -zv
```

### Debugging a container that exits immediately
```bash
docker run -it --entrypoint sh myapp:1.0     # get a shell instead of running the app
docker commit <stopped-container> debug-img && docker run -it --entrypoint sh debug-img
```

### Debugging an image that has no shell (distroless)
```bash
docker debug <container>        # Docker Desktop / Pro feature
# or attach a toolbox container that shares the target's namespaces:
docker run -it --rm --pid container:<c> --network container:<c> nicolaka/netshoot
```

### Build failures
```bash
docker build --progress=plain --no-cache .   # full output, no cache
docker build --target build -t dbg . && docker run -it dbg sh   # inspect an intermediate stage
```

---

## 10.3 Logging
- By default Docker uses the `json-file` log driver, which **grows without limit**.
- Limit it per container:
  ```bash
  docker run --log-opt max-size=10m --log-opt max-file=3 ...
  ```
- Or globally in `/etc/docker/daemon.json`:
  ```json
  { "log-driver": "json-file", "log-opts": { "max-size": "10m", "max-file": "3" } }
  ```
  Then run `sudo systemctl restart docker` (this only applies to new containers).

---

## 10.4 Disk cleanup

```bash
docker system df            # disk usage by images, containers, volumes and build cache
docker system df -v

docker container prune      # stopped containers
docker image prune          # dangling images
docker image prune -a       # all unused images
docker volume prune         # unused volumes   (data loss risk!)
docker network prune
docker builder prune        # build cache
docker system prune         # containers + networks + dangling images + build cache
docker system prune -a --volumes   # EVERYTHING unused (be careful)
```
Use `--filter "until=24h"` to remove only older objects.

---

## 10.5 Daemon-level checks
```bash
systemctl status docker
journalctl -u docker --since "1 hour ago"
docker info
```

---

## Exercises (break things on purpose)
1. Run `docker run -d --name bad alpine notacommand`. Find the exit code and the reason.
2. Run a container whose app listens on 127.0.0.1. Explain why `-p` doesn't work and fix it.
3. Leave a required env var out of the Postgres image and read the logs to find what's missing.
4. Put two containers on different networks and debug why they can't connect.
5. Trigger an OOM kill with `--memory 20m` and confirm it with `inspect`.
6. Run `docker system df`, then clean up safely.
7. Watch `docker events` in one terminal while you start and stop containers in another.

## Checklist
- [ ] I follow a systematic debugging flow
- [ ] I can debug a container that has no shell or exits immediately
- [ ] I limit log sizes
- [ ] I can check and clean up disk usage safely
