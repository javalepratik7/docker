# 7. Docker Compose

## Learning goals
- Define multi-container apps in a `compose.yaml` file
- Use environment files, volumes, networks and health checks
- Manage separate dev and prod setups with override files and profiles

---

## 7.1 Why Compose?
Instead of long `docker run` commands for each service, you describe the whole app in **one YAML file** and run:
```bash
docker compose up -d
```
Compose automatically creates a **network** for the project, so services reach each other by **service name**.

> Use `docker compose` (v2, a plugin). The old `docker-compose` (v1, Python) is deprecated. The file name is `compose.yaml` (`docker-compose.yml` still works). The top-level `version:` key is obsolete.

---

## 7.2 A full example

```yaml
# compose.yaml
services:
  web:
    build: ./web                 # build from ./web/Dockerfile
    image: myorg/web:dev         # name for the built image
    ports:
      - "8080:3000"
    environment:
      DATABASE_URL: postgres://app:${DB_PASSWORD}@db:5432/app
      REDIS_URL: redis://cache:6379
    depends_on:
      db:
        condition: service_healthy
      cache:
        condition: service_started
    restart: unless-stopped

  db:
    image: postgres:16
    environment:
      POSTGRES_USER: app
      POSTGRES_PASSWORD: ${DB_PASSWORD}
      POSTGRES_DB: app
    volumes:
      - pgdata:/var/lib/postgresql/data
    healthcheck:
      test: ["CMD-SHELL", "pg_isready -U app"]
      interval: 5s
      timeout: 3s
      retries: 5

  cache:
    image: redis:7-alpine

volumes:
  pgdata:
```

`.env` (in the same folder; Compose reads it automatically for `${VAR}` substitution):
```
DB_PASSWORD=supersecret
```

---

## 7.3 Common service keys

| Key | Purpose |
|---|---|
| `image` | The image to use (or the name to give the built image) |
| `build` | A build context, or `{context, dockerfile, args, target}` |
| `ports` | Publish ports, `"HOST:CONTAINER"` (quote them) |
| `expose` | Ports for other services only (documentation) |
| `environment` / `env_file` | Environment variables |
| `volumes` | Named volumes or bind mounts |
| `networks` | Custom networks |
| `depends_on` | Start order, plus conditions (`service_healthy`, `service_completed_successfully`) |
| `healthcheck` | A health test |
| `restart` | Restart policy |
| `command` / `entrypoint` | Override CMD / ENTRYPOINT |
| `deploy.resources.limits` | CPU and memory limits |
| `profiles` | Optional services |

> `depends_on` without a condition only controls **start order**, not whether the service is **ready**. Use healthchecks with `condition: service_healthy`.

---

## 7.4 Commands

```bash
docker compose up -d            # create and start everything
docker compose up -d --build    # rebuild images first
docker compose ps               # status
docker compose logs -f web      # follow one service's logs
docker compose exec web sh      # a shell in a running service
docker compose run --rm web npm test   # a one-off command in a new container
docker compose stop / start / restart
docker compose down             # stop and remove containers and the network
docker compose down -v          # ...and remove volumes too (deletes data!)
docker compose config           # show the final merged config (great for debugging)
docker compose pull             # pull the latest images
docker compose build
docker compose watch            # sync or rebuild on file changes (dev)
```

---

## 7.5 Networks in Compose

```yaml
services:
  proxy:
    image: nginx
    networks: [frontend]
  api:
    build: ./api
    networks: [frontend, backend]
  db:
    image: postgres:16
    networks: [backend]          # the proxy cannot reach the db

networks:
  frontend:
  backend:
```

---

## 7.6 Dev vs prod: override files

Compose automatically merges `compose.yaml` + `compose.override.yaml`.

```yaml
# compose.override.yaml (dev only)
services:
  web:
    volumes:
      - ./web:/app            # live code
    environment:
      NODE_ENV: development
    command: npm run dev
```
```bash
docker compose up -d                                          # dev (base + override)
docker compose -f compose.yaml -f compose.prod.yaml up -d     # prod
```

## 7.7 Profiles
```yaml
services:
  adminer:
    image: adminer
    ports: ["8081:8080"]
    profiles: [debug]
```
```bash
docker compose --profile debug up -d
```

---

## Exercises
1. Write a compose file for nginx + a static HTML bind mount, and start it.
2. Build the full web + Postgres + Redis app above (any simple web app will do).
3. Remove the healthcheck condition, restart the stack, and watch the web service fail while the database is still starting.
4. Run `docker compose down` and then `up`. Is the data still there? Then try `down -v`.
5. Add a dev override with a bind mount and live reload.
6. Add Adminer under a `debug` profile.
7. Run `docker compose config` to see the merged result.

## Checklist
- [ ] I can write a compose.yaml for a multi-service app
- [ ] I use .env and variable substitution
- [ ] I use healthchecks with depends_on conditions
- [ ] I can separate dev and prod with override files and profiles
