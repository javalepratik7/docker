# Learn Docker from Scratch

A step-by-step Docker course in two parts:

- **Part 1: Learn the concepts.** There are 11 topics. Each one has its own notes file in [docs/](docs/) and ready-to-use prompts you can paste to Claude (or any AI tutor).
- **Part 2: Build a real project.** You build a frontend, a backend and a MySQL database, all running in Docker. Then you add CI/CD: GitHub, GitHub Actions, Docker Hub, and deployment to AWS EC2. [Jump to Part 2](#part-2-real-project-full-stack-app-with-docker-and-cicd)

---

## How to use this repo

1. Go through the topics **in order**. Each one builds on the one before it.
2. For each topic:
   1. Read the matching file in `docs/`.
   2. Paste the **Learn** prompt below to get a detailed explanation.
   3. Paste the **Practice** prompt to get hands-on exercises and run them yourself.
   4. Paste the **Quiz** prompt to check what you understood.
   5. Tick the checkbox in the progress tracker below.
3. Keep your practice files in a `practice/<topic>/` folder so you can come back to them later.

---

## Progress tracker

| # | Topic | Notes | Done |
|---|-------|-------|------|
| 1 | Introduction and installation | [01-introduction.md](docs/01-introduction.md) | [ ] |
| 2 | Images | [02-images.md](docs/02-images.md) | [ ] |
| 3 | Containers | [03-containers.md](docs/03-containers.md) | [ ] |
| 4 | Dockerfile | [04-dockerfile.md](docs/04-dockerfile.md) | [ ] |
| 5 | Data and storage | [05-storage.md](docs/05-storage.md) | [ ] |
| 6 | Networking | [06-networking.md](docs/06-networking.md) | [ ] |
| 7 | Docker Compose | [07-docker-compose.md](docs/07-docker-compose.md) | [ ] |
| 8 | Registries and sharing images | [08-registries.md](docs/08-registries.md) | [ ] |
| 9 | Security | [09-security.md](docs/09-security.md) | [ ] |
| 10 | Debugging and maintenance | [10-debugging.md](docs/10-debugging.md) | [ ] |
| 11 | Advanced (BuildKit, CI/CD, Swarm, Kubernetes) | [11-advanced.md](docs/11-advanced.md) | [ ] |
| ★ | Real project with CI/CD | [Part 2](#part-2-real-project-full-stack-app-with-docker-and-cicd) | [ ] |

---

## Part 1: Prompts for each topic

> Tip: before the first prompt, paste this **context prompt** once so the tutor knows your level:
>
> ```
> I am learning Docker from scratch on Linux. I know basic terminal commands but nothing about containers.
> Teach me like a patient mentor: explain the "why" before the "how", use simple analogies,
> show real commands with their expected output, and point out common beginner mistakes.
> Keep each answer focused on one topic.
> ```

### 1. Introduction and installation
**Learn**
```
Teach me Docker fundamentals in detail, following docs/01-introduction.md:
what Docker is, the problem it solves, containers vs virtual machines (with a diagram),
Docker architecture (client, dockerd, containerd, runc, registry), and how a
"docker run" command flows through these parts. Then guide me through installing
Docker Engine on Linux, running it without sudo, and checking the install.
```
**Practice**
```
Give me 5 hands-on exercises to check my Docker installation and understand the architecture
(docker version, docker info, hello-world, and so on). For each one, tell me what output to expect and what it means.
```
**Quiz**
```
Quiz me with 10 questions on Docker basics, containers vs VMs, and Docker architecture.
Ask one question at a time, wait for my answer, then correct me.
```

### 2. Images
**Learn**
```
Explain Docker images in depth, following docs/02-images.md: what an image is, layers and
the union filesystem, image IDs vs tags vs digests, registries and Docker Hub, official images,
and why "latest" is risky. Show every image command (pull, images, inspect, history, rmi, prune, tag) with examples.
```
**Practice**
```
Give me hands-on exercises on Docker images: pull different versions of an image, compare their sizes
(alpine vs slim vs full), inspect their layers, tag them, and clean them up.
```
**Quiz**
```
Quiz me with 10 questions on Docker images, layers, tags and digests, one at a time.
```

### 3. Containers
**Learn**
```
Teach me Docker containers in detail, following docs/03-containers.md: the container lifecycle and states,
docker run and all its important flags (-d, -it, --name, -p, -e, --rm, --restart),
port mapping, exec vs attach, logs, inspect, and exit codes. Explain what happens
internally when a container starts (namespaces, cgroups).
```
**Practice**
```
Give me 8 hands-on container exercises that get gradually harder: run nginx on a custom port,
run an interactive ubuntu shell, pass environment variables, follow logs, exec into a running container,
use restart policies, and clean up stopped containers.
```
**Quiz**
```
Quiz me with 10 scenario-based questions on running and managing containers, one at a time.
```

### 4. Dockerfile
**Learn**
```
Teach me how to write Dockerfiles in depth, following docs/04-dockerfile.md: every instruction
(FROM, WORKDIR, COPY, ADD, RUN, CMD, ENTRYPOINT, ENV, ARG, EXPOSE, USER, HEALTHCHECK),
CMD vs ENTRYPOINT (shell form vs exec form), .dockerignore, layer caching and the right
instruction order, multi-stage builds, and best practices. Use a Node.js or Python app as the example.
```
**Practice**
```
Help me containerize a small web app step by step. First write a simple naive Dockerfile,
then improve it: better caching, .dockerignore, a non-root user, and a multi-stage build.
Compare image sizes and build times after each step.
```
**Quiz**
```
Show me 5 Dockerfiles that have mistakes in them and ask me to find and fix the problems, one at a time.
```

### 5. Data and storage
**Learn**
```
Explain Docker storage in depth, following docs/05-storage.md: why containers are ephemeral,
the container writable layer, named volumes vs bind mounts vs tmpfs, when to use each one,
the -v vs --mount syntax, volume drivers, and how to back up and restore a volume.
```
**Practice**
```
Give me hands-on storage exercises: show that data is lost without a volume, keep a database's data
in a named volume, use a bind mount for live code reloading, and back up and restore a volume.
```
**Quiz**
```
Quiz me with 8 questions on volumes, bind mounts and data persistence, one at a time.
```

### 6. Networking
**Learn**
```
Teach me Docker networking in depth, following docs/06-networking.md: network drivers
(bridge, host, none, overlay, macvlan), the default bridge vs user-defined bridges,
container DNS and service discovery, how port publishing works with iptables, and how to
connect containers to each other.
```
**Practice**
```
Give me networking exercises: connect an app container to a database container through a user-defined
network, show that DNS works by container name, isolate containers on separate networks,
and try host networking.
```
**Quiz**
```
Quiz me with 8 questions on Docker networking, one at a time.
```

### 7. Docker Compose
**Learn**
```
Teach me Docker Compose in depth, following docs/07-docker-compose.md: the compose.yaml structure,
services, build vs image, ports, volumes, environment and .env files, networks, depends_on with
healthcheck conditions, profiles, override files, and every common docker compose command.
```
**Practice**
```
Help me build a multi-container app with Docker Compose: a web app, a PostgreSQL database and Redis,
with persistent volumes, health checks, environment variables from .env, and a separate
override file for development.
```
**Quiz**
```
Show me 5 compose.yaml files that have bugs in them and ask me to fix them, one at a time.
```

### 8. Registries and sharing images
**Learn**
```
Explain Docker registries in depth, following docs/08-registries.md: Docker Hub, GHCR, ECR and other
private registries, image naming (registry/namespace/repo:tag), docker login, tag and push,
a versioning strategy (semver, git SHA), and how to run a local registry.
```
**Practice**
```
Walk me through pushing my own image to Docker Hub with proper version tags, pulling it on a clean
system, and running a local private registry with the registry:2 image.
```
**Quiz**
```
Quiz me with 6 questions on registries, tagging and image versioning, one at a time.
```

### 9. Security
**Learn**
```
Teach me Docker security best practices in depth, following docs/09-security.md: running as non-root,
minimal and distroless base images, image vulnerability scanning (docker scout, Trivy),
handling secrets correctly, read-only filesystems, dropping Linux capabilities,
resource limits, and why the docker group is effectively root.
```
**Practice**
```
Give me a deliberately insecure Dockerfile and docker run command. Guide me through scanning it,
finding the problems, and hardening it step by step.
```
**Quiz**
```
Quiz me with 8 questions on Docker security, one at a time.
```

### 10. Debugging and maintenance
**Learn**
```
Teach me how to debug and maintain Docker in depth, following docs/10-debugging.md: logs, inspect, stats,
top, events, diff, how to debug a container that exits straight away or keeps restarting,
debugging networking problems, and how to clean up disk space safely with system df and prune.
```
**Practice**
```
Give me 5 broken Docker setups, one at a time (a crashing container, a wrong port, a missing env var,
DNS failing, the disk filling up), and coach me through debugging each one without giving me the answer straight away.
```
**Quiz**
```
Quiz me with 8 troubleshooting scenarios, one at a time.
```

### 11. Advanced
**Learn**
```
Teach me advanced Docker topics, following docs/11-advanced.md: BuildKit features (cache mounts,
build secrets), docker buildx and multi-platform builds, Docker in CI/CD with GitHub Actions,
Docker Swarm basics, and how Docker relates to Kubernetes. What should I learn next?
```
**Practice**
```
Help me set up a GitHub Actions workflow that builds a multi-platform image with buildx,
scans it, and pushes it to GHCR with version tags.
```
**Quiz**
```
Quiz me with 8 questions on BuildKit, buildx, CI/CD and orchestration, one at a time.
```

---

## Part 2: Real project: full-stack app with Docker and CI/CD

### What you will build

A **Task Manager** app with three containers. Every `git push` builds new images, pushes them to Docker Hub and deploys them to AWS EC2.

```
                 LOCAL (your laptop)                               CLOUD
 +------------------------------------------+
 | frontend (React -> nginx)   :3000        |
 | backend  (Node.js/Express)  :5000        |
 | mysql    (mysql:8.4 + volume)            |
 |        docker compose up                 |
 +--------------------+---------------------+
                      | git push (main)
                      v
              +---------------+   build, test,      +--------------------------------+
              |    GitHub     |-- push images ----> |  Docker Hub                    |
              | (repo + CI/CD |                     |  pratikjavale712/taskapp-*     |
              |  via Actions) |                     +---------------+----------------+
              +-------+-------+                                     | docker compose pull
                      | SSH deploy                                  v
                      +-------------------------------------> +------------------------------+
                                                              |  AWS EC2 (Ubuntu + Docker)   |
                                                              |  frontend :80 -> backend     |
                                                              |  -> mysql (volume)           |
                                                              +------------------------------+
```

### Project decisions (use these names everywhere)

| Item | Value |
|---|---|
| Project folder | `~/Desktop/Code/Docker/taskapp` |
| GitHub repo | `taskapp` |
| Frontend | React + Vite, built and served by **nginx**, which also proxies `/api` to the backend |
| Backend | Node.js 22 + Express + `mysql2` (a REST API for tasks) |
| Database | Official `mysql:8.4` image. You don't build this one |
| Docker Hub images | `pratikjavale712/taskapp-frontend`, `pratikjavale712/taskapp-backend` |
| Image tags | `latest` + `sha-<git-commit>` (and `v1.0.0` for releases) |
| CI/CD | GitHub Actions |
| Server | AWS EC2, Ubuntu 24.04, free-tier instance |

### Final folder structure

```
taskapp/
├── frontend/
│   ├── src/ ...
│   ├── Dockerfile          # multi-stage: node build -> nginx
│   ├── nginx.conf          # serves the React app and proxies /api -> backend:5000
│   └── .dockerignore
├── backend/
│   ├── src/ ...
│   ├── Dockerfile
│   └── .dockerignore
├── db/
│   └── init.sql            # creates the tasks table on the first run
├── compose.yaml            # local development (builds images)
├── compose.prod.yaml       # production on EC2 (pulls images from Docker Hub)
├── .env.example            # template; the real .env is never committed
├── .gitignore
├── .github/workflows/
│   └── ci-cd.yml
└── README.md
```

### Project progress tracker

| Step | Task | Read first | Done |
|---|---|---|---|
| 0 | Check prerequisites | [01](docs/01-introduction.md) | [ ] |
| 1 | Create the project skeleton and local Git | - | [ ] |
| 2 | Create the GitHub repo and push | - | [ ] |
| 3 | Build the backend API | - | [ ] |
| 4 | Build the frontend | - | [ ] |
| 5 | Dockerize the backend | [04](docs/04-dockerfile.md) | [ ] |
| 6 | Dockerize the frontend (multi-stage + nginx) | [04](docs/04-dockerfile.md) | [ ] |
| 7 | Run everything with Docker Compose + MySQL | [05](docs/05-storage.md), [06](docs/06-networking.md), [07](docs/07-docker-compose.md) | [ ] |
| 8 | Create Docker Hub repos and push images by hand | [08](docs/08-registries.md) | [ ] |
| 9 | CI: GitHub Actions builds and pushes images | [11](docs/11-advanced.md) | [ ] |
| 10 | Create the AWS EC2 server | [09](docs/09-security.md) | [ ] |
| 11 | Deploy to EC2 by hand | [07](docs/07-docker-compose.md) | [ ] |
| 12 | CD: deploy to EC2 automatically on every push | [11](docs/11-advanced.md) | [ ] |
| 13 | Production polish (domain, HTTPS, backups, rollback) | [09](docs/09-security.md), [10](docs/10-debugging.md) | [ ] |

> **Project context prompt.** Paste this at the start of every new chat about the project, so the tutor knows the setup:
>
> ```
> I am learning Docker by building a project called "taskapp" on Linux (Ubuntu).
> Stack: React + Vite frontend (served by nginx in production), Node.js 22 + Express backend
> using mysql2, and a MySQL 8.4 database, all running in Docker with Docker Compose.
> Project folder: ~/Desktop/Code/Docker/taskapp. GitHub repo: taskapp.
> Docker Hub username: pratikjavale712. Images: pratikjavale712/taskapp-frontend and
> pratikjavale712/taskapp-backend. CI/CD: GitHub Actions builds and pushes the images to
> Docker Hub, then deploys to an AWS EC2 Ubuntu server with docker compose.
> I am a beginner: explain each file you create, give me the exact commands to run,
> tell me what output to expect, and wait for me to confirm before moving to the next step.
> ```

---

### Step 0: Check prerequisites

Run these and make sure each one works:
```bash
docker --version && docker compose version   # Docker Engine + the Compose plugin
docker run --rm hello-world
git --version
node --version     # Node 22 for local development (optional once everything runs in Docker)
```
Accounts you need:
- [x] Docker Hub (`pratikjavale712`)
- [ ] GitHub
- [ ] AWS (free tier). **Set up a billing alert** before launching anything

Set up Git and an SSH key for GitHub (once per laptop):
```bash
git config --global user.name "Your Name"
git config --global user.email "you@example.com"
ssh-keygen -t ed25519 -C "you@example.com"     # press Enter to accept the defaults
cat ~/.ssh/id_ed25519.pub                       # copy this
```
Then go to GitHub → **Settings → SSH and GPG keys → New SSH key**, paste the key and save. Test it with `ssh -T git@github.com`.

---

### Step 1: Create the project skeleton and local Git

**Prompt**
```
Step 1 of my taskapp project: help me create the project skeleton.
Give me the commands to create the folder structure (frontend/, backend/, db/),
a good root .gitignore for Node + Docker (node_modules, dist, .env, logs),
a .env.example with the MySQL and backend variables we will need
(MYSQL_ROOT_PASSWORD, MYSQL_DATABASE, MYSQL_USER, MYSQL_PASSWORD, DB_HOST, DB_PORT, PORT),
and a short project README. Then initialise git on the "main" branch and make the first commit.
Explain why .env must never be committed.
```
✅ **Done when:** `git log` shows your first commit and `git status` is clean.

---

### Step 2: Create the GitHub repo and push

**Option A: on the GitHub website**
1. Go to https://github.com/new
2. **Repository name:** `taskapp`
3. **Visibility:** Public, so it can be part of your portfolio (or Private)
4. **Do NOT** tick "Add a README", ".gitignore" or "license". The project already exists locally
5. Click **Create repository**
6. Connect your local project and push:
   ```bash
   cd ~/Desktop/Code/Docker/taskapp
   git remote add origin git@github.com:<your-github-username>/taskapp.git
   git branch -M main
   git push -u origin main
   ```

**Option B: with the GitHub CLI** (`sudo apt install gh`, then `gh auth login`)
```bash
cd ~/Desktop/Code/Docker/taskapp
gh repo create taskapp --public --source=. --remote=origin --push
```

**Prompt** (to understand the Git workflow)
```
Step 2 of taskapp: I created the GitHub repo "taskapp" and pushed my first commit.
Explain the Git workflow I should use from now on (branches, commits, push, pull requests),
which branch will trigger deployments later (main), and good commit message habits.
```
✅ **Done when:** you can see your files on github.com/<your-github-username>/taskapp.

---

### Step 3: Build the backend API

**Prompt**
```
Step 3 of taskapp: build the backend in backend/ with Node.js 22 + Express + mysql2.
Requirements:
- REST API: GET /api/health, GET /api/tasks, POST /api/tasks, PUT /api/tasks/:id, DELETE /api/tasks/:id
- Read every config value from environment variables (DB_HOST, DB_PORT, DB_USER, DB_PASSWORD, DB_NAME, PORT)
- Use a connection pool, and retry the database connection on startup (MySQL starts slowly in Docker)
- /api/health should also check the database connection
- Listen on 0.0.0.0, and shut down gracefully on SIGTERM
- Also write db/init.sql that creates the "tasks" table (id, title, completed, created_at)
Explain each file. For now, show me how to test it with a temporary MySQL container:
docker run -d --name mysql-dev -e MYSQL_ROOT_PASSWORD=... -p 3306:3306 mysql:8.4
and curl commands for every endpoint.
```
✅ **Done when:** `curl localhost:5000/api/tasks` returns JSON. Then commit and push.

---

### Step 4: Build the frontend

**Prompt**
```
Step 4 of taskapp: create the frontend in frontend/ with React + Vite.
A simple, clean Task Manager UI: list tasks, add a task, mark it complete, delete it.
Call the backend with relative URLs (/api/tasks) so the same build works locally and in production.
For local development, configure the Vite dev server proxy so /api goes to http://localhost:5000.
Explain the structure and give me the commands to run it in dev mode.
```
✅ **Done when:** the UI at http://localhost:5173 can create and delete tasks. Then commit and push.

---

### Step 5: Dockerize the backend

**Prompt**
```
Step 5 of taskapp: write backend/Dockerfile and backend/.dockerignore following best practices:
- node:22-alpine base, pinned version
- copy package*.json first and run npm ci --omit=dev (for layer caching)
- run as the non-root "node" user, exec-form CMD, EXPOSE 5000
- a HEALTHCHECK that calls /api/health
Explain every line. Then show me how to build it as pratikjavale712/taskapp-backend:dev,
run it on a user-defined network next to a mysql container, and check the image size and layers.
```
✅ **Done when:** the containerized backend talks to the MySQL container through the network.

---

### Step 6: Dockerize the frontend (multi-stage build + nginx)

**Prompt**
```
Step 6 of taskapp: write frontend/Dockerfile as a multi-stage build:
stage 1 uses node:22-alpine to run npm ci and npm run build; stage 2 uses nginx:alpine to serve /dist.
Also write frontend/nginx.conf that:
- serves the React app, with a fallback to index.html for client-side routing
- proxies /api/ to http://backend:5000 (the backend service name in Compose)
- enables gzip and sensible caching headers for static assets
And write frontend/.dockerignore. Explain why the final image has no Node.js in it, and compare
its size with a single-stage build.
```
✅ **Done when:** the `pratikjavale712/taskapp-frontend:dev` image builds, and it is small (around 50 MB or less).

---

### Step 7: Run everything with Docker Compose + MySQL

**Prompt**
```
Step 7 of taskapp: write compose.yaml for local development with 3 services:
- mysql: mysql:8.4, a named volume for its data, db/init.sql mounted into /docker-entrypoint-initdb.d,
  a healthcheck using mysqladmin ping, credentials from .env, and NO published port (or 127.0.0.1:3306 only)
- backend: built from ./backend, depends_on mysql with condition service_healthy, env vars from .env
- frontend: built from ./frontend, published as 3000:80, depends_on backend
Use two networks: "frontend-net" (frontend + backend) and "backend-net" (backend + mysql),
so the frontend cannot reach the database directly.
Explain how the services find each other by name. Then give me the commands to start it,
watch the logs, open a MySQL shell inside the container, check that data survives
"docker compose down" + "up", and explain what "down -v" would do.
```
✅ **Done when:** http://localhost:3000 works end to end, and your tasks are still there after a restart. Then commit and push.

---

### Step 8: Create Docker Hub repos and push images by hand

Do this once by hand, so you understand exactly what CI will automate later.

**Create the repositories** on https://hub.docker.com/repositories/pratikjavale712
1. Click **Create a repository**
2. **Namespace:** `pratikjavale712`, **Name:** `taskapp-backend`
3. **Visibility:** Public (the free plan has very few private repos), then click **Create**
4. Repeat for `taskapp-frontend`

> Docker Hub also creates a repo automatically the first time you push, but creating it by hand lets you set the description and visibility first.

**Create an access token** (CI will use this instead of your password)
1. Docker Hub → avatar → **Account settings → Personal access tokens → Generate new token**
2. **Description:** `github-actions-taskapp`, **Access permissions:** Read & Write
3. **Copy the token now.** It is shown only once. Keep it somewhere safe. You will need it in Step 9

**Push by hand**
```bash
docker login -u pratikjavale712          # paste the token when it asks for a password
docker build -t pratikjavale712/taskapp-backend:v0.1.0  -t pratikjavale712/taskapp-backend:latest  ./backend
docker build -t pratikjavale712/taskapp-frontend:v0.1.0 -t pratikjavale712/taskapp-frontend:latest ./frontend
docker push --all-tags pratikjavale712/taskapp-backend
docker push --all-tags pratikjavale712/taskapp-frontend
```

**Prompt**
```
Step 8 of taskapp: I pushed my images to Docker Hub by hand. Explain image tagging strategy for
CI/CD (latest vs sha-<commit> vs v1.2.3), why production should deploy a specific tag
instead of latest, and how I would roll back to an earlier version.
```
✅ **Done when:** both repos on Docker Hub show the `v0.1.0` and `latest` tags.

---

### Step 9: CI with GitHub Actions (build, test and push on every push)

**Add secrets to GitHub:** repo → **Settings → Secrets and variables → Actions → New repository secret**

| Secret name | Value |
|---|---|
| `DOCKERHUB_USERNAME` | `pratikjavale712` |
| `DOCKERHUB_TOKEN` | the access token from Step 8 |

**Prompt**
```
Step 9 of taskapp: write .github/workflows/ci-cd.yml (the CI part only for now).
- Trigger on push to main, and on pull requests (on a PR: build and test only, don't push)
- Job "test": install and run the backend tests and a frontend build check (add a few simple tests if there are none)
- Job "build-and-push" (needs: test, and only on main): use docker/setup-buildx-action,
  docker/login-action with the DOCKERHUB_USERNAME and DOCKERHUB_TOKEN secrets, docker/metadata-action
  for the tags (latest + sha-<short-sha>), and docker/build-push-action with GitHub Actions caching
  (type=gha) to build and push pratikjavale712/taskapp-backend and pratikjavale712/taskapp-frontend
  (use a matrix so both images are built by one job definition)
- Add a Trivy scan step that reports critical vulnerabilities
Explain every line of the workflow, then show me how to watch the run in the Actions tab
and how to debug a failed step.
```
✅ **Done when:** you push a small change, the Actions run turns green, and Docker Hub shows a new `sha-xxxxxxx` tag.

---

### Step 10: Create the AWS EC2 server

**Launch the instance** (AWS Console → EC2 → **Launch instance**)
1. **Name:** `taskapp-server`
2. **AMI:** Ubuntu Server 24.04 LTS
3. **Instance type:** a **Free tier eligible** one (t2.micro or t3.micro)
4. **Key pair:** create one called `taskapp-key` (.pem) and download it. Then run `chmod 400 ~/Downloads/taskapp-key.pem`
5. **Security group (firewall):**
   - SSH (22): **My IP** only
   - HTTP (80): Anywhere (0.0.0.0/0)
   - HTTPS (443): Anywhere (needed later, in Step 13)
   - **Do NOT** open 3306 (MySQL) or 5000 (backend). Only nginx is public
6. **Storage:** 20 GB gp3 (the free tier allows up to 30 GB)
7. Click **Launch**. Then, optionally, attach an **Elastic IP** so the IP address doesn't change when you restart the instance

> **Cost warning:** stop the instance when you are not using it. Also check that your billing alert is set up.

**Connect and install Docker**
```bash
ssh -i ~/Downloads/taskapp-key.pem ubuntu@<EC2-PUBLIC-IP>
# on the server:
curl -fsSL https://get.docker.com | sh
sudo usermod -aG docker ubuntu && exit     # log out and back in so the group change applies
docker run --rm hello-world
```

**Prompt**
```
Step 10 of taskapp: I launched an Ubuntu 24.04 EC2 instance and installed Docker.
Explain security groups and why only port 80/443 (and 22 from my IP) should be open.
Help me harden the server: add swap (micro instances have only 1 GB RAM, which is tight for MySQL),
enable automatic security updates, set the Docker log size limits in /etc/docker/daemon.json,
and make sure Docker starts on boot.
```
✅ **Done when:** you can SSH in, `docker ps` works without sudo, and swap is active (`free -h`).

---

### Step 11: Deploy to EC2 by hand

**Prompt**
```
Step 11 of taskapp: write compose.prod.yaml for EC2. It should:
- use image: pratikjavale712/taskapp-backend:${TAG:-latest} and taskapp-frontend (NO build:)
- publish only the frontend on port 80
- keep the MySQL data in a named volume, with the healthcheck and depends_on conditions
- use restart: unless-stopped, resource limits and log rotation
Then walk me through deploying it by hand: create ~/taskapp on the server, copy compose.prod.yaml
and db/init.sql there (scp), create the production .env on the server (never in Git),
run docker compose -f compose.prod.yaml pull && up -d, check the logs, and open http://<EC2-IP>.
Also show me how to roll back by setting TAG=sha-<older-commit>.
```
✅ **Done when:** the app works at `http://<EC2-PUBLIC-IP>`.

---

### Step 12: CD: deploy to EC2 automatically on every push

**Add more GitHub secrets**

| Secret name | Value |
|---|---|
| `EC2_HOST` | the EC2 public IP (or Elastic IP) |
| `EC2_USER` | `ubuntu` |
| `EC2_SSH_KEY` | the full contents of `taskapp-key.pem` |

> Because SSH is limited to *My IP*, GitHub's runners won't be able to connect. Ask the tutor about the options: open port 22 to everyone with key-only authentication (simple, fine for learning), allow GitHub's IP ranges, or use AWS SSM instead of SSH (most secure).

**Prompt**
```
Step 12 of taskapp: extend .github/workflows/ci-cd.yml with a "deploy" job that runs after
build-and-push, only on main. It should SSH into EC2 using the EC2_HOST, EC2_USER and EC2_SSH_KEY secrets
(appleboy/ssh-action or plain ssh), copy the latest compose.prod.yaml, and run
TAG=sha-<this commit> docker compose -f compose.prod.yaml pull && up -d, then remove old images.
Add a smoke test step that curls http://EC2_HOST/api/health and fails the workflow if it is unhealthy.
Explain the whole pipeline end to end, how to use GitHub "environments" for a manual
approval before production, and the trade-offs between SSH, allowing GitHub's IP ranges, and AWS SSM.
```
✅ **Done when:** you change some text in the UI, `git push`, and see the change live on EC2 a few minutes later without touching the server. 🎉

---

### Step 13: Production polish

Use one prompt for each improvement:
```
Step 13 of taskapp: add a domain name and free HTTPS with Let's Encrypt
(compare Caddy as a reverse proxy vs nginx + certbot) and update compose.prod.yaml.
```
```
Step 13 of taskapp: set up automatic daily MySQL backups on EC2 (mysqldump from the container
to a file, rotated, and optionally uploaded to S3), and show me how to restore one.
```
```
Step 13 of taskapp: add basic monitoring: container health, disk space alerts, and centralised logs.
What is the simplest option for a single EC2 server?
```
```
Step 13 of taskapp: review my whole project (Dockerfiles, compose files and workflow) as a senior
DevOps engineer. List the security, reliability and performance improvements by priority.
```
```
Step 13 of taskapp: what are the next steps after this setup? Explain moving the database to
AWS RDS, using AWS ECR instead of Docker Hub, and when to move to ECS or Kubernetes.
```

---

### Common problems in this project

| Problem | Likely cause | Where to look |
|---|---|---|
| The backend crashes with `ECONNREFUSED mysql:3306` | MySQL is not ready yet | healthcheck + `depends_on: condition: service_healthy`, plus retry logic |
| The frontend loads but `/api` returns 502 | The nginx proxy is pointing at the wrong host or port | `nginx.conf` → `proxy_pass http://backend:5000` |
| `init.sql` didn't run | It only runs when the volume is **empty** | `docker compose down -v` (deletes the data!) |
| `denied: requested access to the resource is denied` on push | Not logged in, or the image name doesn't start with `pratikjavale712/` | `docker login`, then check the tag |
| GitHub Actions can't log in to Docker Hub | Wrong or expired token, or a typo in a secret name | Repo Settings → Secrets |
| The EC2 instance freezes or MySQL gets killed | Out of memory on a micro instance | Add swap, set memory limits |
| The site isn't reachable on EC2 | Port 80 isn't open in the security group | EC2 → Security groups → Inbound rules |

## Revision prompts

```
Make me a one-page Docker cheat sheet of the commands I am most likely to use day to day, grouped by category.
```
```
Interview me as if for a junior DevOps role, with 15 Docker questions from basic to advanced, one at a time.
```
