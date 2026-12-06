package com.salesforce.automation.pages;

import com.salesforce.automation.config.ConfigReader;
import com.salesforce.automation.exceptions.FrameworkException;
import org.openqa.selenium.NoSuchElementException;
import org.openqa.selenium.StaleElementReferenceException;
import org.openqa.selenium.TimeoutException;
import org.openqa.selenium.WebDriver;
import org.openqa.selenium.WebDriverException;
import org.openqa.selenium.WebElement;
import org.openqa.selenium.support.PageFactory;
import org.openqa.selenium.support.ui.ExpectedConditions;
import org.openqa.selenium.support.ui.WebDriverWait;

import java.time.Duration;

public abstract class BasePage {

    protected final WebDriver driver;
    protected final WebDriverWait wait;

    protected BasePage(WebDriver driver) {
        if (driver == null) {
            throw new FrameworkException("WebDriver instance must not be null");
        }
        this.driver = driver;
        this.wait = new WebDriverWait(driver, Duration.ofSeconds(ConfigReader.getInt("explicit.wait.seconds")));
        this.wait.ignoring(StaleElementReferenceException.class);
        PageFactory.initElements(driver, this);
    }

    protected WebElement waitForVisible(WebElement element, String name) {
        try {
            return wait.until(ExpectedConditions.visibilityOf(element));
        } catch (TimeoutException e) {
            throw new FrameworkException("Element not visible within timeout: " + name, e);
        }
    }

    protected void click(WebElement element, String name) {
        try {
            wait.until(ExpectedConditions.elementToBeClickable(element)).click();
        } catch (TimeoutException e) {
            throw new FrameworkException("Element not clickable within timeout: " + name, e);
        } catch (WebDriverException e) {
            throw new FrameworkException("Unable to click element: " + name, e);
        }
    }

    protected void type(WebElement element, String value, String name) {
        try {
            WebElement visible = waitForVisible(element, name);
            visible.clear();
            visible.sendKeys(value == null ? "" : value);
        } catch (WebDriverException e) {
            throw new FrameworkException("Unable to type into element: " + name, e);
        }
    }

    protected String readText(WebElement element, String name) {
        try {
            return waitForVisible(element, name).getText().trim();
        } catch (WebDriverException e) {
            throw new FrameworkException("Unable to read text of element: " + name, e);
        }
    }

    protected boolean isDisplayed(WebElement element) {
        try {
            return element.isDisplayed();
        } catch (NoSuchElementException | StaleElementReferenceException e) {
            return false;
        }
    }

    public String getTitle() {
        return driver.getTitle();
    }

    public String getCurrentUrl() {
        return driver.getCurrentUrl();
    }
}
