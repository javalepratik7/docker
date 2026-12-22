# 6. Networking

## Learning goals
- Understand Docker's network drivers
- Connect containers using user-defined networks and DNS
- Understand port publishing

---

## 6.1 Network drivers

| Driver | Description | Use case |
|---|---|---|
| `bridge` | A private internal network on the host (the default) | Most single-host setups |
| `host` | The container uses the host's network stack directly | Maximum performance; no port mapping needed (Linux only) |
| `none` | No networking | Fully isolated jobs |
| `overlay` | Spans multiple Docker hosts | Swarm or multi-host clusters |
| `macvlan` | The container gets its own MAC and IP address on your LAN | Legacy apps that must look like physical devices |

```bash
docker network ls       # bridge, host and none exist by default
```

---

## 6.2 The default bridge vs a user-defined bridge

```
          Host (eth0: 192.168.1.10)
   +--------------------------------------+
   |  docker0 / br-xxxx  (172.18.0.1)     |
   |     |               |                |
   |  [web 172.18.0.2] [db 172.18.0.3]    |
   +--------------------------------------+
```

| | Default `bridge` | User-defined bridge |
|---|---|---|
| DNS by container name | No | **Yes** |
| Isolation | Every container shares it | Only containers you attach |
| Connect or disconnect while running | No | Yes |

**Always create your own network** for containers that need to talk to each other.

```bash
docker network create appnet
docker run -d --name db  --network appnet -e POSTGRES_PASSWORD=secret postgres:16
docker run -d --name web --network appnet -p 8080:80 nginx
docker exec web getent hosts db       # resolves to db's IP address
```
The app connects to the database using the hostname **`db`**, never a hard-coded IP address.

---

## 6.3 Port publishing
- Containers on the same network can reach each other on **any** port. No `-p` is needed for that.
- `-p HOST:CONTAINER` is only needed to reach a container **from outside** (your browser, other machines).
- Docker writes iptables (NAT) rules to forward host traffic into the container.
- `EXPOSE` in a Dockerfile is only documentation.

```bash
-p 8080:80               # every host interface
-p 127.0.0.1:8080:80     # localhost only (safer for databases)
-p 5000-5005:5000-5005   # a range of ports
-p 53:53/udp             # UDP
```

> Gotcha: published ports bypass `ufw`'s rules on many Linux setups, because Docker manages iptables directly. Bind to `127.0.0.1` when you don't need outside access.

---

## 6.4 Network commands

```bash
docker network create --driver bridge --subnet 172.30.0.0/16 mynet
docker network inspect mynet
docker network connect mynet <container>      # a container can be on several networks
docker network disconnect mynet <container>
docker network rm mynet
docker network prune
```

## 6.5 Host and none
```bash
docker run --rm --network host nginx          # nginx is now on host port 80 directly
docker run --rm --network none alpine ip addr # only the loopback interface
```

## 6.6 Reaching the host from a container
- Linux: `--add-host=host.docker.internal:host-gateway`, then use `host.docker.internal`
- Docker Desktop: `host.docker.internal` works out of the box

---

## 6.7 Debugging tools
```bash
docker run --rm -it --network appnet nicolaka/netshoot   # a toolbox with curl, dig, nslookup, tcpdump, ...
# inside it:  dig db   |   curl http://web   |   nc -zv db 5432
```

---

## Exercises
1. Run two alpine containers on the **default** bridge and try `ping <name>`. It fails. Why?
2. Create `appnet`, put both containers on it, and ping by name again.
3. Run Postgres and Adminer (`adminer` image) on the same network, publish only Adminer, and log in using the host `db`.
4. Put a container on two networks and check which containers it can reach.
5. Run nginx with `--network host` and open http://localhost.
6. Use netshoot to look up a container's DNS name.

## Checklist
- [ ] I know the network drivers and when to use each one
- [ ] I always use a user-defined network for multi-container apps
- [ ] I understand that published ports are only for access from outside Docker
- [ ] I can debug connectivity between containers
