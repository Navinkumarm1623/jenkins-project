# 🚀 Jenkins CI/CD Pipeline — Docker + AWS EC2

<p align="center">
  <img src="https://img.shields.io/badge/Jenkins-D24939?style=for-the-badge&logo=jenkins&logoColor=white" />
  <img src="https://img.shields.io/badge/Docker-2496ED?style=for-the-badge&logo=docker&logoColor=white" />
  <img src="https://img.shields.io/badge/AWS_EC2-FF9900?style=for-the-badge&logo=amazon-aws&logoColor=white" />
  <img src="https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white" />
  <img src="https://img.shields.io/badge/CI%2FCD-Pipeline-blue?style=for-the-badge" />
</p>

> A fully automated CI/CD pipeline using Jenkins that builds a Docker image from a Node.js web app, pushes it to Docker Hub, and deploys it to an AWS EC2 instance — all triggered by a Git push.

---

## 📌 Table of Contents

- [Overview](#-overview)
- [Pipeline Flow](#-pipeline-flow)
- [Project Structure](#-project-structure)
- [Prerequisites](#-prerequisites)
- [Jenkins Setup](#-jenkins-setup)
- [Running Locally](#-running-locally)
- [Pipeline Stages](#-pipeline-stages)
- [Environment Variables](#-environment-variables)
- [Author](#-author)

---

## 🌐 Overview

This project demonstrates a real-world DevOps CI/CD workflow:

1. Developer pushes code to GitHub
2. Jenkins detects the change via webhook
3. Jenkins builds and tests the app
4. Docker image is built and pushed to Docker Hub
5. Jenkins SSHs into an EC2 instance and deploys the new container
6. A health check confirms the app is live

---

## 🔄 Pipeline Flow

```
  Developer
     │
     │  git push
     ▼
  GitHub Repo
     │
     │  Webhook trigger
     ▼
  Jenkins Server
     │
     ├── 🔍 Checkout Code
     ├── 🧪 Run Tests
     ├── 🐳 Build Docker Image
     ├── 🔐 Login to Docker Hub
     ├── 📤 Push Image to Docker Hub
     ├── 🚀 SSH → Deploy to EC2
     └── ✅ Health Check
```

---

## 📁 Project Structure

```
Jenkins-CICD/
├── Jenkinsfile          # Pipeline definition (declarative syntax)
├── .gitignore
│
└── app/
    ├── server.js        # Node.js Express web application
    ├── package.json     # Dependencies and scripts
    └── Dockerfile       # Container build instructions
```

---

## ✅ Prerequisites

| Tool            | Purpose                        |
|----------------|--------------------------------|
| Jenkins         | CI/CD server                   |
| Docker          | Build & run containers         |
| AWS EC2         | Deployment target              |
| Docker Hub account | Image registry              |
| GitHub account  | Source code + webhook          |

### Required Jenkins Plugins
- **Git Plugin** — clone repositories
- **Pipeline Plugin** — declarative pipeline support
- **SSH Agent Plugin** — SSH into EC2
- **Credentials Binding Plugin** — manage secrets

---

## ⚙️ Jenkins Setup

### Step 1 — Add Credentials in Jenkins

Go to **Jenkins → Manage Jenkins → Credentials → Global → Add Credentials**

| ID                      | Kind                     | Value                         |
|------------------------|--------------------------|-------------------------------|
| `dockerhub-credentials` | Username & Password      | Docker Hub username/password  |
| `ec2-ssh-key`          | SSH Username with Private Key | Your EC2 `.pem` key content |

### Step 2 — Create Pipeline Job

1. New Item → **Pipeline**
2. Under **Pipeline**, select **Pipeline script from SCM**
3. SCM: **Git**, Repository URL: `https://github.com/Navinkumarm1623/Jenkins-CICD`
4. Script Path: `Jenkinsfile`

### Step 3 — Set EC2_HOST Environment Variable

Go to **Manage Jenkins → Configure System → Global Properties → Environment Variables**

```
Name:  EC2_HOST
Value: <your-ec2-public-ip>
```

### Step 4 — Configure GitHub Webhook

In your GitHub repo: **Settings → Webhooks → Add webhook**

```
Payload URL: http://<your-jenkins-ip>:8080/github-webhook/
Content type: application/json
Trigger: Just the push event
```

---

## 💻 Running Locally

```bash
# Clone the repo
git clone https://github.com/Navinkumarm1623/Jenkins-CICD.git
cd Jenkins-CICD/app

# Install dependencies
npm install

# Start the app
npm start

# Visit: http://localhost:3000
# Health: http://localhost:3000/health
```

### Using Docker locally

```bash
cd app
docker build -t simple-webapp .
docker run -p 3000:3000 simple-webapp
```

---

## 🔧 Pipeline Stages

| Stage               | Description                                          |
|--------------------|------------------------------------------------------|
| 🔍 **Checkout**     | Clones the latest code from GitHub                   |
| 🧪 **Test**         | Runs `npm test` to validate the application          |
| 🐳 **Build Image**  | Builds Docker image tagged with build number         |
| 🔐 **Docker Login** | Authenticates with Docker Hub using stored credentials |
| 📤 **Push Image**   | Pushes image to Docker Hub (`navinkumarm1623/simple-webapp`) |
| 🚀 **Deploy to EC2**| SSHs into EC2, pulls latest image, restarts container |
| ✅ **Health Check** | Hits `/health` endpoint to confirm successful deploy |

---

## 🔒 Environment Variables

| Variable                 | Description                              |
|-------------------------|------------------------------------------|
| `DOCKER_IMAGE`          | Docker Hub image name                    |
| `DOCKER_TAG`            | Build number used as image tag           |
| `EC2_HOST`              | Public IP of the EC2 deployment target   |
| `EC2_USER`              | SSH user (default: `ec2-user`)           |
| `APP_PORT`              | Port the app is exposed on (default: `3000`) |
| `DOCKERHUB_CREDENTIALS` | Jenkins credential ID for Docker Hub     |
| `EC2_SSH_KEY`           | Jenkins credential ID for EC2 SSH key    |

---

## 🛡️ Best Practices Applied

- **Declarative Pipeline** — clean, readable `Jenkinsfile` with stages
- **Credentials managed in Jenkins** — no secrets in source code
- **Docker layer caching** — `package.json` copied before source for faster builds
- **Health check** — pipeline fails if app doesn't respond post-deploy
- **Container restart policy** — `--restart always` ensures app survives reboots
- **Image tagging** — every build tagged with build number for traceability
- **Post actions** — cleanup of local images after pipeline completion

---

## 👨‍💻 Author

**Navin Kumar M**
- GitHub: [@Navinkumarm1623](https://github.com/Navinkumarm1623)
- LinkedIn: [Connect with me](https://www.linkedin.com/in/naveenkumarm9/)

---

<p align="center">
  ⭐ Star this repo if it helped you understand CI/CD pipelines!
</p>
