package com.salesforce.automation.pages;

import com.salesforce.automation.config.ConfigReader;
import com.salesforce.automation.exceptions.FrameworkException;
import io.qameta.allure.Step;
import org.openqa.selenium.TimeoutException;
import org.openqa.selenium.WebDriver;
import org.openqa.selenium.WebDriverException;
import org.openqa.selenium.WebElement;
import org.openqa.selenium.support.FindBy;
import org.openqa.selenium.support.ui.ExpectedConditions;

import java.net.URI;

public class LoginPage extends BasePage {

    private static final String LOGIN_HOST = "login.salesforce.com";

    private enum LoginOutcome {
        NAVIGATED_AWAY,
        ERROR_DISPLAYED
    }

    @FindBy(xpath = "//h1[normalize-space()='Salesforce login']")
    private WebElement header;

    @FindBy(xpath = "//input[@id='username']")
    private WebElement usernameInput;

    @FindBy(xpath = "//input[@id='password']")
    private WebElement passwordInput;

    @FindBy(xpath = "//input[@id='Login']")
    private WebElement loginButton;

    @FindBy(xpath = "//input[@id='rememberUn']")
    private WebElement rememberMeCheckbox;

    @FindBy(xpath = "//label[normalize-space()='Remember me']")
    private WebElement rememberMeLabel;

    @FindBy(xpath = "//a[@id='forgot_password_link']")
    private WebElement forgotPasswordLink;

    @FindBy(xpath = "//a[@id='mydomainLink']")
    private WebElement customDomainLink;

    @FindBy(xpath = "//div[@id='error']")
    private WebElement errorMessage;

    public LoginPage(WebDriver driver) {
        super(driver);
    }

    @Step("Open Salesforce login page")
    public LoginPage open() {
        try {
            driver.get(ConfigReader.get("base.url"));
            waitForVisible(usernameInput, "Username input");
            return this;
        } catch (WebDriverException e) {
            throw new FrameworkException("Unable to open Salesforce login page", e);
        }
    }

    @Step("Enter username: {username}")
    public LoginPage enterUsername(String username) {
        type(usernameInput, username, "Username input");
        return this;
    }

    @Step("Enter password")
    public LoginPage enterPassword(String password) {
        type(passwordInput, password, "Password input");
        return this;
    }

    @Step("Click Log In button")
    public LoginPage clickLogin() {
        click(loginButton, "Log In button");
        return this;
    }

    @Step("Set Remember me checkbox to {checked}")
    public LoginPage setRememberMe(boolean checked) {
        if (isRememberMeSelected() != checked) {
            click(rememberMeCheckbox, "Remember me checkbox");
        }
        return this;
    }

    @Step("Login with username: {username}")
    public LoginPage login(String username, String password) {
        enterUsername(username);
        clickLogin();
        waitForPasswordOrError();
        if (isPasswordFieldDisplayed()) {
            enterPassword(password);
            clickLogin();
        }
        return this;
    }

    @Step("Submit login form without username")
    public LoginPage submitEmptyUsername() {
        type(usernameInput, "", "Username input");
        clickLogin();
        return this;
    }

    @Step("Wait for login result")
    public boolean waitForSuccessfulLogin() {
        try {
            LoginOutcome outcome = wait.until(d -> {
                if (isDisplayed(errorMessage)) {
                    return LoginOutcome.ERROR_DISPLAYED;
                }
                return hasLeftLoginForm() ? LoginOutcome.NAVIGATED_AWAY : null;
            });
            return outcome == LoginOutcome.NAVIGATED_AWAY;
        } catch (TimeoutException e) {
            throw new FrameworkException("Login neither succeeded nor displayed an error within timeout", e);
        }
    }

    @Step("Read login error message")
    public String getErrorMessage() {
        return readText(errorMessage, "Login error message");
    }

    public boolean isErrorDisplayed() {
        return isDisplayed(errorMessage);
    }

    public boolean isHeaderDisplayed() {
        return isDisplayed(waitForVisible(header, "Login header"));
    }

    public boolean isUsernameFieldDisplayed() {
        return isDisplayed(usernameInput);
    }

    public boolean isPasswordFieldDisplayed() {
        return isDisplayed(passwordInput);
    }

    public boolean isLoginButtonEnabled() {
        return waitForVisible(loginButton, "Log In button").isEnabled();
    }

    public boolean isRememberMeDisplayed() {
        return isDisplayed(rememberMeCheckbox) && isDisplayed(rememberMeLabel);
    }

    public boolean isRememberMeSelected() {
        try {
            return rememberMeCheckbox.isSelected();
        } catch (WebDriverException e) {
            throw new FrameworkException("Unable to read Remember me checkbox state", e);
        }
    }

    public boolean isForgotPasswordLinkDisplayed() {
        return isDisplayed(forgotPasswordLink);
    }

    public boolean isCustomDomainLinkDisplayed() {
        return isDisplayed(customDomainLink);
    }

    public String getUsernameInputType() {
        return waitForVisible(usernameInput, "Username input").getDomAttribute("type");
    }

    public String getPasswordInputType() {
        return waitForVisible(passwordInput, "Password input").getDomAttribute("type");
    }

    private void waitForPasswordOrError() {
        try {
            wait.until(ExpectedConditions.or(
                    ExpectedConditions.visibilityOf(passwordInput),
                    ExpectedConditions.visibilityOf(errorMessage)));
        } catch (TimeoutException e) {
            throw new FrameworkException("Neither password field nor error message appeared after submitting username", e);
        }
    }

    private boolean hasLeftLoginForm() {
        String url = driver.getCurrentUrl();
        if (url == null) {
            return false;
        }
        try {
            URI uri = URI.create(url);
            String path = uri.getPath() == null ? "" : uri.getPath();
            boolean onLoginForm = LOGIN_HOST.equalsIgnoreCase(uri.getHost()) && (path.isEmpty() || "/".equals(path));
            return !onLoginForm;
        } catch (IllegalArgumentException e) {
            throw new FrameworkException("Unable to parse current URL: " + url, e);
        }
    }
}
