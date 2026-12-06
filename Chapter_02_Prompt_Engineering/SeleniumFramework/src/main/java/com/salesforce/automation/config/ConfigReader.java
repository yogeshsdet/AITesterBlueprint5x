package com.salesforce.automation.config;

import com.salesforce.automation.exceptions.FrameworkException;

import java.io.IOException;
import java.io.InputStream;
import java.util.Locale;
import java.util.Properties;

public final class ConfigReader {

    private static final String CONFIG_FILE = "config.properties";
    private static final Properties PROPERTIES = load();

    private ConfigReader() {
    }

    private static Properties load() {
        Properties properties = new Properties();
        try (InputStream stream = ConfigReader.class.getClassLoader().getResourceAsStream(CONFIG_FILE)) {
            if (stream == null) {
                throw new FrameworkException("Configuration file not found on classpath: " + CONFIG_FILE);
            }
            properties.load(stream);
            return properties;
        } catch (IOException e) {
            throw new FrameworkException("Unable to read configuration file: " + CONFIG_FILE, e);
        }
    }

    public static String get(String key) {
        String value = getOptional(key);
        if (value == null) {
            throw new FrameworkException("Missing configuration value for key: " + key);
        }
        return value;
    }

    public static String getOptional(String key) {
        String systemValue = System.getProperty(key);
        if (isPresent(systemValue)) {
            return systemValue.trim();
        }
        String envValue = System.getenv(key.toUpperCase(Locale.ROOT).replace('.', '_'));
        if (isPresent(envValue)) {
            return envValue.trim();
        }
        String fileValue = PROPERTIES.getProperty(key);
        return isPresent(fileValue) ? fileValue.trim() : null;
    }

    public static int getInt(String key) {
        String value = get(key);
        try {
            return Integer.parseInt(value);
        } catch (NumberFormatException e) {
            throw new FrameworkException("Configuration value for key '" + key + "' is not an integer: " + value, e);
        }
    }

    public static boolean getBoolean(String key) {
        return Boolean.parseBoolean(get(key));
    }

    private static boolean isPresent(String value) {
        return value != null && !value.isBlank();
    }
}
