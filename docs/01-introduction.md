# 1. Introduction and Installation

## Learning goals
- Understand what Docker is and why it exists
- Know how containers differ from virtual machines
- Understand Docker's architecture
- Install Docker on Linux and check that it works

---

## 1.1 What is Docker?
Docker is a platform for **packaging an application together with everything it needs** (code, runtime, libraries, config) into a single unit called a **container**. That container runs the same way on any machine that has Docker installed.

### The problem it solves: "it works on my machine"
Without Docker:
- A developer has Python 3.12 but the server has Python 3.8.
- A library version differs between machines.
- Setting up a new developer's laptop takes a whole day.

With Docker:
- The environment is defined once, in a `Dockerfile`.
- Every machine (dev, test, prod) runs the **same image**.
- Setting up becomes `docker run ...` or `docker compose up`.

### Analogy
A shipping container: whatever is inside (cars, food, electronics), cranes, ships and trucks handle it the same way. A Docker container does the same for software.

---

## 1.2 Containers vs virtual machines

```
     Virtual machines                    Containers
+---------+---------+             +---------+---------+
|  App A  |  App B  |             |  App A  |  App B  |
| Bins/Lib| Bins/Lib|             | Bins/Lib| Bins/Lib|
| Guest OS| Guest OS|             +---------+---------+
+---------+---------+             |   Docker Engine   |
|    Hypervisor     |             +-------------------+
+-------------------+             |   Host OS kernel  |
|      Host OS      |             +-------------------+
+-------------------+             |   Infrastructure  |
|  Infrastructure   |             +-------------------+
+-------------------+
```

| | Virtual machine | Container |
|---|---|---|
| Isolation | A full guest OS for each VM | Shares the host kernel |
| Size | Gigabytes | Megabytes |
| Start time | Minutes | Seconds or less |
| Overhead | High | Very low |
| Isolation strength | Stronger (hardware level) | Process level (namespaces) |

**Key idea:** a container is just a **normal Linux process** that has been isolated using kernel features:
- **Namespaces** control what a process can *see* (PID, network, mount, user, and others).
- **cgroups** control how much it can *use* (CPU, memory, I/O).

---

## 1.3 Docker architecture

```
 docker CLI  --REST API-->  dockerd (Docker daemon)
                                 |
                             containerd   (manages the container lifecycle)
                                 |
                               runc       (creates the container with namespaces and cgroups)
                                 |
                          your container process

 dockerd <---> Registry (Docker Hub, GHCR, ...)   pulls and pushes images
```

| Component | Role |
|---|---|
| **Docker CLI** (`docker`) | The command you type; it sends requests to the daemon |
| **dockerd** | The background service; manages images, containers, networks and volumes |
| **containerd** | An industry-standard runtime that manages container lifecycles |
| **runc** | A low-level runtime that actually spawns the container |
| **Registry** | Stores and distributes images (Docker Hub is the default) |

### What happens when you run `docker run nginx`?
1. The CLI sends the request to `dockerd`.
2. `dockerd` checks for the `nginx:latest` image locally.
3. If it is not there, it **pulls** the image from Docker Hub.
4. It creates a container (adding a writable layer on top of the image).
5. It sets up networking and storage.
6. containerd and runc start the process inside new namespaces and cgroups.

### Core objects
- **Image**: a read-only template (like a class)
- **Container**: a running instance of an image (like an object)
- **Volume**: persistent storage
- **Network**: how containers communicate

---

## 1.4 Installing Docker on Linux (Ubuntu/Debian)

> Docker Desktop is a GUI app for macOS, Windows and Linux. On a Linux server, use **Docker Engine**.

```bash
# Remove old or conflicting packages
for pkg in docker.io docker-doc docker-compose podman-docker containerd runc; do sudo apt-get remove -y $pkg; done

# Add Docker's official GPG key and repository
sudo apt-get update
sudo apt-get install -y ca-certificates curl
sudo install -m 0755 -d /etc/apt/keyrings
sudo curl -fsSL https://download.docker.com/linux/ubuntu/gpg -o /etc/apt/keyrings/docker.asc
sudo chmod a+r /etc/apt/keyrings/docker.asc

echo "deb [arch=$(dpkg --print-architecture) signed-by=/etc/apt/keyrings/docker.asc] \
https://download.docker.com/linux/ubuntu $(. /etc/os-release && echo "$VERSION_CODENAME") stable" | \
sudo tee /etc/apt/sources.list.d/docker.list > /dev/null

# Install
sudo apt-get update
sudo apt-get install -y docker-ce docker-ce-cli containerd.io docker-buildx-plugin docker-compose-plugin
```

Always check the official guide for the latest steps: https://docs.docker.com/engine/install/

### Run Docker without sudo
```bash
sudo usermod -aG docker $USER
newgrp docker        # or log out and back in
```
> Warning: membership of the `docker` group is effectively **root access** on the host. Only add trusted users.

### Start Docker on boot
```bash
sudo systemctl enable --now docker
```

---

## 1.5 Checking the installation

```bash
docker version        # client and server versions (if the server part fails, the daemon is not running)
docker info           # system-wide info: containers, images, storage driver, ...
docker run hello-world
```

`hello-world` prints a message that explains the exact steps above (pull, create, run, output).

---

## Exercises
1. Run `docker version` and identify the client and server sections.
2. Run `docker info` and find the storage driver, cgroup driver, and number of images.
3. Run `hello-world` twice. Why is the second run faster?
4. Run `ps aux | grep dockerd` and `systemctl status docker`.
5. Run `docker run -it ubuntu bash`, then `cat /etc/os-release` and `ps aux` inside it. How many processes do you see? Why?

## Checklist
- [ ] I can explain containers vs VMs in two sentences
- [ ] I can name the parts of Docker's architecture
- [ ] Docker is installed and works without sudo
- [ ] I know what namespaces and cgroups do
