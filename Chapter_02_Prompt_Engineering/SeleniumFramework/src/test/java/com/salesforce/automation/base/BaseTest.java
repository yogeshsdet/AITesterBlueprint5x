package com.salesforce.automation.base;

import com.salesforce.automation.config.ConfigReader;
import com.salesforce.automation.driver.DriverFactory;
import com.salesforce.automation.exceptions.FrameworkException;
import com.salesforce.automation.pages.LoginPage;
import io.qameta.allure.Allure;
import org.openqa.selenium.OutputType;
import org.openqa.selenium.TakesScreenshot;
import org.openqa.selenium.WebDriver;
import org.openqa.selenium.WebDriverException;
import org.testng.ITestResult;
import org.testng.annotations.AfterMethod;
import org.testng.annotations.BeforeMethod;
import org.testng.annotations.BeforeTest;

import java.io.ByteArrayInputStream;
import java.io.IOException;
import java.io.OutputStream;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.util.Properties;

public abstract class BaseTest {

    protected WebDriver driver;
    protected LoginPage loginPage;

    @BeforeTest(alwaysRun = true)
    public void writeAllureEnvironment() {
        Path resultsDir = Paths.get(System.getProperty("allure.results.directory", "target/allure-results"));
        Properties environment = new Properties();
        environment.setProperty("Browser", ConfigReader.get("browser"));
        environment.setProperty("Headless", ConfigReader.get("headless"));
        environment.setProperty("Base.URL", ConfigReader.get("base.url"));
        environment.setProperty("Java", System.getProperty("java.version"));
        try {
            Files.createDirectories(resultsDir);
            try (OutputStream stream = Files.newOutputStream(resultsDir.resolve("environment.properties"))) {
                environment.store(stream, null);
            }
        } catch (IOException e) {
            throw new FrameworkException("Unable to write Allure environment file", e);
        }
    }

    @BeforeMethod(alwaysRun = true)
    public void setUp() {
        driver = DriverFactory.initDriver();
        loginPage = new LoginPage(driver).open();
    }

    @AfterMethod(alwaysRun = true)
    public void tearDown(ITestResult result) {
        try {
            if (result.getStatus() == ITestResult.FAILURE) {
                attachScreenshot(result.getName());
            }
        } finally {
            DriverFactory.quitDriver();
        }
    }

    private void attachScreenshot(String testName) {
        try {
            byte[] screenshot = ((TakesScreenshot) DriverFactory.getDriver()).getScreenshotAs(OutputType.BYTES);
            Allure.addAttachment("Failure screenshot - " + testName, "image/png", new ByteArrayInputStream(screenshot), "png");
        } catch (WebDriverException | FrameworkException e) {
            Allure.addAttachment("Screenshot capture failed - " + testName, e.getMessage());
        }
    }
}
