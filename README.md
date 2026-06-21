# Spring Boot Quote REST API & Docker Package

A modern, containerized Spring Boot microservice that serves random and category-filtered quotes. It features an interactive, glassmorphic dark-mode landing page that acts as a live API test playground and client code generator.

Designed for learning, this repository is configured to compile, package, and publish automatically to **GitHub Packages** (GitHub Container Registry) using GitHub Actions.

---

## 🚀 Features

* **Interactive API Terminal**: A live, web-based playground (`http://localhost:8080`) built with glassmorphism CSS, featuring:
  * Dynamic HTTP request execution against the local service.
  * Real-time formatted and syntax-highlighted JSON outputs.
  * Live response metrics (Status codes and server response times).
* **REST Endpoints**:
  * `GET /api/quotes/random` - Retrieve a single random quote.
  * `GET /api/quotes` - Fetch all quotes (optional `category` filter).
  * `GET /api/quotes/{id}` - Fetch a specific quote by ID.
  * `POST /api/quotes` - Create and store a new quote dynamically in memory.
* **Multi-Language Integrations**: Code generators for `cURL`, `Fetch API (JavaScript)`, `Python`, and `Java`.
* **Container Ready**: Production JRE-21 Alpine Docker image build configurations.
* **CI/CD Ready**: Automated workflow to build and push container images to GitHub Packages (GHCR).

---

## 🛠️ Tech Stack

* **Backend**: Spring Boot 3.x, Java 21, Spring Web MVC
* **Frontend**: HTML5, Vanilla CSS3 (Custom Glassmorphic Theme), JavaScript ES6, FontAwesome CDN
* **Containerization**: Docker
* **CI/CD**: GitHub Actions & GitHub Container Registry (`ghcr.io`)

---

## 📦 How to Publish to GitHub Packages (Docker Image)

GitHub Packages operates a container registry at `ghcr.io`. Here is how you can host your Docker image there:

### Method A: Automate with GitHub Actions (Recommended)

1. Create a repository on GitHub (e.g. `github.com/muhammedshibilm/spring-rest-api`).
2. Push this project to the repository:
   ```bash
   git init
   git add .
   git commit -m "Initialize project"
   git remote add origin https://github.com/muhammedshibilm/spring-rest-api.git
   git branch -M main
   git push -u origin main
   ```
3. GitHub will trigger the workflow defined in `.github/workflows/publish.yml`. It will automatically build the code, construct the Docker image, and publish it under your GitHub profile's **Packages** tab as:
   `ghcr.io/muhammedshibilm/spring-rest-api:latest`

### Method B: Manual CLI Build and Push

If you prefer to publish manually via the command line:

1. **Build the JAR locally**:
   ```bash
   mvn clean package -DskipTests
   ```
2. **Build and tag your Docker Image**:
   Substitute `USERNAME` with your GitHub username (e.g., `muhammedshibilm`):
   ```bash
   docker build -t ghcr.io/USERNAME/spring-rest-api:latest .
   ```
3. **Log in to GitHub Container Registry**:
   Generate a Personal Access Token (PAT) with `read:packages`, `write:packages`, and `delete:packages` scopes in GitHub Developer Settings, then run:
   ```bash
   echo "YOUR_PAT_TOKEN" | docker login ghcr.io -u USERNAME --password-stdin
   ```
4. **Push the image**:
   ```bash
   docker push ghcr.io/USERNAME/spring-rest-api:latest
   ```

---

## 💻 Running the App Locally

### Running with Maven
Start the Spring Boot server directly:
```bash
./mvnw spring-boot:run
```
Visit `http://localhost:8080` in your web browser.

### Running with Docker
1. Build the JAR:
   ```bash
   mvn clean package -DskipTests
   ```
2. Build the Docker Image:
   ```bash
   docker build -t quote-api:latest .
   ```
3. Spin up the container:
   ```bash
   docker run -d -p 8080:8080 --name quote-api-container quote-api:latest
   ```
4. Access the playground at `http://localhost:8080`.
