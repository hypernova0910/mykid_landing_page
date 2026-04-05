# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with this repository.

## Stack

- **Java 25** + **Spring Boot 4.0.5**
- **Spring MVC** (web layer via `spring-boot-starter-webmvc`)
- **Spring Data JPA** (persistence via `spring-boot-starter-data-jpa`)
- **PostgreSQL** (runtime database driver)
- **Maven** (build tool — use `./mvnw` wrapper, not a system-installed `mvn`)

## Common Commands

```bash
# Build (skip tests)
./mvnw package -DskipTests

# Run the application
./mvnw spring-boot:run

# Run all tests
./mvnw test

# Run a single test class
./mvnw test -Dtest=LandingpageApplicationTests

# Run a single test method
./mvnw test -Dtest=LandingpageApplicationTests#contextLoads
```

## Architecture

Spring Boot 4.x project, entry point `LandingpageApplication.java`, package `com.mykidv2.landingpage`.

**Landing page flow:**
- `LandingPageController` maps `GET /` → Thymeleaf template `templates/index.html`
- Static assets served from `src/main/resources/static/` (css, js)
- `index.html` is a single-page layout with anchor-based navigation — sections: `#trang-chu`, `#gioi-thieu`, `#tinh-nang`, `#thong-so`, `#goi-cuoc`, `#tai-ung-dung`, `#nha-phat-trien`, `#chinh-sach`

**JPA/DataSource:** auto-configuration is excluded in `application.properties` — the landing page does not need a database. To re-enable, remove the `spring.autoconfigure.exclude` line and uncomment the datasource properties.

**Frontend:** vanilla CSS with custom properties (see `:root` block in `style.css`). Primary colors: red `#D82128`, blue `#0065C3`, navy `#1A2B5F`. All scroll animations use `IntersectionObserver` in `main.js`. No build step — CSS/JS are plain files.