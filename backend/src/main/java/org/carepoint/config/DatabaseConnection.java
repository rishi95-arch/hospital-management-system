package org.carepoint.config;

import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.SQLException;
import java.util.Properties;

/** Opens a short-lived JDBC connection using environment variables, never source-code secrets. */
public final class DatabaseConnection {
    private DatabaseConnection() { }

    public static Connection getConnection() throws SQLException {
        String url = requiredEnv("DB_URL");
        String username = requiredEnv("DB_USERNAME");
        String password = requiredEnv("DB_PASSWORD");
        String sslMode = System.getenv().getOrDefault("DB_SSL_MODE", "VERIFY_IDENTITY");
        Properties properties = new Properties();
        properties.setProperty("user", username);
        properties.setProperty("password", password);
        properties.setProperty("sslMode", sslMode);
        properties.setProperty("connectTimeout", "10000");
        properties.setProperty("socketTimeout", "20000");
        return DriverManager.getConnection(url, properties);
    }

    static String requiredEnv(String name) throws SQLException {
        String value = System.getenv(name);
        if (value == null || value.isBlank()) throw new SQLException("Required environment variable is not configured: " + name);
        return value;
    }
}
