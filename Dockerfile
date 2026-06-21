# Use lightweight JRE 21 Alpine image for execution
FROM eclipse-temurin:21-jre-alpine

# Set system working directory
WORKDIR /app

# Create a non-root system group and user for security
RUN addgroup -S spring && adduser -S spring -G spring
USER spring:spring

# Copy built JAR into the container
COPY target/*.jar app.jar

# Expose port 8080
EXPOSE 8080

# Run the jar file
ENTRYPOINT ["java", "-Djava.security.egd=file:/dev/./urandom", "-jar", "app.jar"]
