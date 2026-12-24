FROM maven:3.9-eclipse-temurin-17 AS build
WORKDIR /app
COPY pom.xml .
COPY src src
RUN mvn -B clean package
FROM eclipse-temurin:17-jre
WORKDIR /app
COPY --from=build /app/target/waste-web-1.0.jar app.jar
USER 10001
CMD ["sh","-c","exec java -jar app.jar --server.address=0.0.0.0 --server.port=${PORT:-10000}"]
