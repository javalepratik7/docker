# 3. Containers

## Learning goals
- Understand the container lifecycle
- Run containers with the most important flags
- Inspect, debug and clean up containers

---

## 3.1 Container lifecycle

```
          docker create         docker start
 image  ----------------> Created ----------> Running <---> Paused
                                                 |     (pause/unpause)
                                     docker stop | (or the main process exits)
                                                 v
                                              Exited ---- docker rm ----> removed
                                                 |
                                   docker start  +--> Running again
```

**Golden rule:** a container lives exactly as long as its **main process (PID 1)** lives. When that process exits, the container stops.

---

## 3.2 `docker run`
`docker run` = `docker pull` (if needed) + `docker create` + `docker start`

```bash
docker run [OPTIONS] IMAGE [COMMAND] [ARG...]
```

| Flag | Meaning | Example |
|---|---|---|
| `-d` | Detached (run in the background) | `docker run -d nginx` |
| `-it` | Interactive with a terminal | `docker run -it ubuntu bash` |
| `--name` | Give it a name | `--name web` |
| `-p host:container` | Publish a port | `-p 8080:80` |
| `-e KEY=VAL` | Set an environment variable | `-e MYSQL_ROOT_PASSWORD=secret` |
| `--env-file` | Load env vars from a file | `--env-file .env` |
| `--rm` | Remove the container automatically when it exits | `docker run --rm alpine echo hi` |
| `--restart` | Restart policy | `--restart unless-stopped` |
| `-v` | Mount a volume (see topic 5) | `-v data:/var/lib/mysql` |
| `--network` | Attach to a network (see topic 6) | `--network mynet` |
| `-w` | Working directory | `-w /app` |
| `--memory`, `--cpus` | Resource limits | `--memory 512m --cpus 1.5` |

### Restart policies
| Policy | Behaviour |
|---|---|
| `no` (default) | Never restart |
| `on-failure[:N]` | Restart only on a non-zero exit code, up to N times |
| `always` | Always restart, including after the Docker daemon restarts |
| `unless-stopped` | Like `always`, but not if you stopped it manually |

### Port mapping
```bash
docker run -d -p 8080:80 nginx          # host 8080 -> container 80
docker run -d -p 127.0.0.1:8080:80 nginx  # only reachable from localhost
docker run -d -P nginx                  # publish every EXPOSEd port on random host ports
docker port <container>                 # show the mappings
```
Then open http://localhost:8080

---

## 3.3 Managing containers

```bash
docker ps                 # running containers
docker ps -a              # all containers, including stopped ones
docker stop web           # SIGTERM, then SIGKILL after 10 s
docker kill web           # SIGKILL immediately
docker start web
docker restart web
docker pause web / docker unpause web
docker rm web             # remove a stopped container
docker rm -f web          # force-remove a running container
docker container prune    # remove all stopped containers
docker rename old new
```

## 3.4 Working with a running container

```bash
docker logs web                 # stdout and stderr
docker logs -f --tail 100 web   # follow the last 100 lines
docker exec -it web sh          # open a shell inside (use bash if the image has it)
docker exec web ls /usr/share/nginx/html
docker inspect web              # full JSON details
docker inspect -f '{{.NetworkSettings.IPAddress}}' web
docker top web                  # processes inside the container
docker stats                    # live CPU and memory usage
docker cp web:/etc/nginx/nginx.conf ./nginx.conf   # copy files out (or in)
docker diff web                 # filesystem changes compared with the image
```

### `exec` vs `attach`
- `docker exec` starts a **new** process inside the container. This is what you normally want.
- `docker attach` connects to the **main** process's stdin and stdout. Pressing Ctrl+C can stop the container. Detach with `Ctrl+P` then `Ctrl+Q`.

---

## 3.5 Exit codes
| Code | Meaning |
|---|---|
| 0 | Success |
| 1 | Application error |
| 125 | The Docker daemon itself failed |
| 126 | The command cannot be invoked (permissions) |
| 127 | Command not found |
| 137 | Killed with SIGKILL (often **out of memory**, or `docker kill`) |
| 143 | Terminated with SIGTERM (`docker stop`) |

```bash
docker inspect -f '{{.State.ExitCode}} {{.State.OOMKilled}}' <container>
```

---

## Exercises
1. Run nginx detached on port 8080 with the name `web`, then open it in your browser.
2. Run `docker exec` into `web`, edit `/usr/share/nginx/html/index.html`, and refresh the page.
3. Run `docker run --rm -it alpine sh`, create a file, then exit. Is the container still there?
4. Run `docker run -d --name loop alpine sh -c 'while true; do date; sleep 1; done'` and follow its logs.
5. Run a container with `--restart unless-stopped`, kill its main process from inside, and watch it restart.
6. Run `docker run --memory 20m alpine sh -c 'x=$(head -c 100M /dev/zero | tr "\0" a)'` and check the exit code and `OOMKilled`.
7. Remove every stopped container with a single command.

## Checklist
- [ ] I understand that a container lives as long as PID 1
- [ ] I can use -d, -it, -p, -e, --name, --rm and --restart
- [ ] I can read logs, exec into a container and inspect it
- [ ] I know what exit codes 137 and 143 mean
