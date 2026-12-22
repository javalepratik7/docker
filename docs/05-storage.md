# 5. Data and Storage

## Learning goals
- Understand why container data is ephemeral
- Use volumes, bind mounts and tmpfs correctly
- Back up and restore data

---

## 5.1 The problem
Each container has a **writable layer** on top of its image. That layer:
- is **deleted** when the container is removed
- is slow (copy-on-write) and tied to that one container

So databases, uploads and other persistent data must be stored **outside** the container.

---

## 5.2 The three mount types

```
          Host                                Container
 /var/lib/docker/volumes/mydata  <-- volume -->   /data
 /home/me/project               <-- bind  -->   /app
 RAM                            <-- tmpfs -->   /tmp/cache
```

| Type | Managed by | Best for |
|---|---|---|
| **Named volume** | Docker | Databases and persistent app data in production |
| **Bind mount** | You (any host path) | Development (live code), config files |
| **tmpfs** | Memory | Temporary or sensitive data that should never touch disk |

---

## 5.3 Named volumes

```bash
docker volume create pgdata
docker volume ls
docker volume inspect pgdata
docker volume rm pgdata
docker volume prune              # remove unused volumes (careful!)

docker run -d --name db \
  -e POSTGRES_PASSWORD=secret \
  -v pgdata:/var/lib/postgresql/data \
  postgres:16
```
- If the volume doesn't exist yet, Docker creates it automatically.
- If the volume is empty, Docker copies the image's existing files at that path into it.
- The data survives `docker rm db`. A new container that mounts `pgdata` sees the same data.

**Anonymous volumes**: `-v /data` (with no name) gets a random name. `docker run --rm` removes it when the container is removed.

---

## 5.4 Bind mounts

```bash
docker run -d -p 8080:80 -v "$(pwd)/site:/usr/share/nginx/html:ro" nginx
docker run -it -v "$(pwd):/app" -w /app node:22 npm run dev
```
- Edit files on your host and the change appears in the container straight away (useful for development).
- A bind mount **hides** whatever the image had at that path.
- `:ro` makes the mount read-only.
- Watch out for file ownership: files the container creates may be owned by root on the host.

---

## 5.5 `-v` vs `--mount`

```bash
# short syntax
-v pgdata:/var/lib/postgresql/data
-v /host/path:/container/path:ro

# long syntax (more explicit; recommended in scripts)
--mount type=volume,source=pgdata,target=/var/lib/postgresql/data
--mount type=bind,source=/host/path,target=/container/path,readonly
--mount type=tmpfs,target=/tmp/cache,tmpfs-size=64m
```
Difference: `-v` with a missing host path **creates a directory**, while `--mount type=bind` gives an **error**.

---

## 5.6 Sharing data between containers
```bash
docker run -d --name writer -v shared:/data alpine sh -c 'while true; do date >> /data/log; sleep 2; done'
docker run --rm -v shared:/data alpine tail /data/log
```

---

## 5.7 Backing up and restoring a volume

```bash
# Backup: mount the volume and a host folder into a temporary container, then tar the volume
docker run --rm -v pgdata:/source:ro -v "$(pwd)":/backup alpine \
  tar czf /backup/pgdata-backup.tar.gz -C /source .

# Restore into a new volume
docker volume create pgdata_restored
docker run --rm -v pgdata_restored:/target -v "$(pwd)":/backup alpine \
  tar xzf /backup/pgdata-backup.tar.gz -C /target
```
> For databases, a logical dump (`pg_dump`, `mysqldump`) is often safer than copying files from a running database.

---

## Exercises
1. Run alpine, write a file, remove the container, then start a new one. Is the file gone?
2. Do the same with a named volume and check that the data persists.
3. Run Postgres with a volume, create a table, remove the container, start a new one with the same volume, and check that the table is still there.
4. Serve a local HTML folder through nginx with a bind mount. Edit the file and refresh the page.
5. Back up the Postgres volume to a tar.gz file and restore it into a new volume.
6. Mount a tmpfs and check it with `df -h` inside the container.

## Checklist
- [ ] I know why data in the writable layer is lost
- [ ] I can choose between a volume, a bind mount and tmpfs
- [ ] I can back up and restore a volume
