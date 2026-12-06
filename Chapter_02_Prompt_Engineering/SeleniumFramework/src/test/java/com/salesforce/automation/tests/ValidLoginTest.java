package com.salesforce.automation.tests;

import com.salesforce.automation.base.BaseTest;
import com.salesforce.automation.config.ConfigReader;
import io.qameta.allure.Description;
import io.qameta.allure.Epic;
import io.qameta.allure.Feature;
import io.qameta.allure.Severity;
import io.qameta.allure.SeverityLevel;
import io.qameta.allure.Story;
import org.testng.Assert;
import org.testng.SkipException;
import org.testng.annotations.Test;
import org.testng.asserts.SoftAssert;

@Epic("Salesforce Authentication")
@Feature("Login Page")
public class ValidLoginTest extends BaseTest {

    @Test(priority = 1, groups = {"smoke", "ui"})
    @Story("Login page UI")
    @Severity(SeverityLevel.CRITICAL)
    @Description("Verify title, header, username field, Log In button, Remember me and links are rendered on the login page")
    public void verifyLoginPageUiElements() {
        SoftAssert softAssert = new SoftAssert();
        softAssert.assertEquals(loginPage.getTitle(), ConfigReader.get("expected.title"), "Page title mismatch");
        softAssert.assertTrue(loginPage.isHeaderDisplayed(), "Login header is not displayed");
        softAssert.assertTrue(loginPage.isUsernameFieldDisplayed(), "Username field is not displayed");
        softAssert.assertEquals(loginPage.getUsernameInputType(), "email", "Username field type mismatch");
        softAssert.assertTrue(loginPage.isLoginButtonEnabled(), "Log In button is not enabled");
        softAssert.assertTrue(loginPage.isRememberMeDisplayed(), "Remember me checkbox is not displayed");
        softAssert.assertTrue(loginPage.isForgotPasswordLinkDisplayed(), "Forgot Your Password link is not displayed");
        softAssert.assertTrue(loginPage.isCustomDomainLinkDisplayed(), "Use Custom Domain link is not displayed");
        softAssert.assertFalse(loginPage.isErrorDisplayed(), "Error message displayed before any action");
        softAssert.assertAll();
    }

    @Test(priority = 2, groups = {"regression", "ui"})
    @Story("Remember me")
    @Severity(SeverityLevel.NORMAL)
    @Description("Verify Remember me checkbox can be selected and cleared")
    public void verifyRememberMeToggle() {
        loginPage.setRememberMe(true);
        Assert.assertTrue(loginPage.isRememberMeSelected(), "Remember me should be selected");
        loginPage.setRememberMe(false);
        Assert.assertFalse(loginPage.isRememberMeSelected(), "Remember me should be cleared");
    }

    @Test(priority = 3, groups = {"regression", "ui"})
    @Story("Password step")
    @Severity(SeverityLevel.NORMAL)
    @Description("Verify the masked password field is shown after a username is submitted")
    public void verifyPasswordFieldShownAfterUsername() {
        loginPage.enterUsername("qa.automation.user@example.com").clickLogin();
        Assert.assertEquals(loginPage.getPasswordInputType(), "password", "Password field is not masked");
        Assert.assertTrue(loginPage.isPasswordFieldDisplayed(), "Password field is not displayed after username submit");
    }

    @Test(priority = 4, groups = {"smoke", "functional"})
    @Story("Valid login")
    @Severity(SeverityLevel.BLOCKER)
    @Description("Verify a user with valid credentials leaves the login form without an error")
    public void verifyValidLogin() {
        String username = ConfigReader.getOptional("sf.username");
        String password = ConfigReader.getOptional("sf.password");
        if (username == null || password == null) {
            throw new SkipException("Insufficient information to determine: provide sf.username and sf.password via -D or SF_USERNAME / SF_PASSWORD");
        }
        boolean loggedIn = loginPage.setRememberMe(false).login(username, password).waitForSuccessfulLogin();
        Assert.assertTrue(loggedIn, "Valid login failed with error: " + (loginPage.isErrorDisplayed() ? loginPage.getErrorMessage() : "none"));
        Assert.assertFalse(loginPage.isErrorDisplayed(), "Error message displayed after valid login");
    }
}
