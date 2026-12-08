FROM maven:3.9.9-eclipse-temurin-17 AS build
WORKDIR /workspace
COPY backend/pom.xml backend/pom.xml
COPY backend/src backend/src
COPY frontend frontend
COPY database database
RUN mvn -B -f backend/pom.xml clean package

FROM tomcat:10.1-jdk17-temurin
ENV PORT=8080
COPY --from=build /workspace/backend/target/carepoint.war /usr/local/tomcat/webapps/ROOT.war
COPY backend/docker/entrypoint.sh /usr/local/bin/carepoint-entrypoint.sh
RUN chmod +x /usr/local/bin/carepoint-entrypoint.sh
EXPOSE 8080
ENTRYPOINT ["/usr/local/bin/carepoint-entrypoint.sh"]
