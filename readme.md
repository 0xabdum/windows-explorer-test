# Windows Explorer Test - Vue + ElysiaJS Monorepo (Podman / Docker)

![Preview](ss/ss.png)

Monorepo ini berisi:

- **Frontend**: Vue.js
- **Backend**: ElysiaJS
- **Database**: PostgreSQL
- **Reverse Proxy**: Nginx
- **Container Engine**: Podman atau Docker

## 📁 Struktur Folder

```
root/
├── frontend/          # Vue.js frontend
├── backend/           # ElysiaJS backend
├── nginx/
│   └── nginx.conf     # Konfigurasi Nginx
├── docker-compose.yml # Docker / Podman Compose
└── README.md
```

---

## 🐳 Menjalankan dengan Docker

```bash
docker compose up -d --build
```

Cek container:

```bash
docker compose ps
```

Stop container:

```bash
docker compose down
```

---

## 🦭 Menjalankan dengan Podman

### Jika pakai podman-compose

```bash
podman-compose up -d --build
```

Stop:

```bash
podman-compose down
```

### Jika pakai Docker Compose + Podman

```bash
docker compose up -d --build
```

---

## 🌐 Akses Aplikasi

| Service  | URL                                                 |
| -------- | --------------------------------------------------- |
| Frontend | [http://localhost:8080](http://localhost:8080)      |
| Backend  | [http://localhost:8080/api/](http://localhost/api/) |
| Database | localhost:5432                                      |
