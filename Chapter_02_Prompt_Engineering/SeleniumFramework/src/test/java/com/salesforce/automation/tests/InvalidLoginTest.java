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
import org.testng.annotations.DataProvider;
import org.testng.annotations.Test;

@Epic("Salesforce Authentication")
@Feature("Login Page")
public class InvalidLoginTest extends BaseTest {

    @DataProvider(name = "invalidCredentials")
    public Object[][] invalidCredentials() {
        return new Object[][]{
                {"qa.invalid.user.zz91@example.com", "WrongPass@123", "error.invalid.credentials"},
                {"not.registered.sf.user@example.org", "Invalid#2026", "error.invalid.credentials"},
                {"qa.invalid.user.zz91@example.com", " ", "error.empty.password"}
        };
    }

    @Test(priority = 1, groups = {"smoke", "negative"})
    @Story("Empty username")
    @Severity(SeverityLevel.CRITICAL)
    @Description("Verify submitting the login form without a username shows the required-username error")
    public void verifyLoginWithEmptyUsername() {
        loginPage.submitEmptyUsername();
        Assert.assertEquals(loginPage.getErrorMessage(), ConfigReader.get("error.empty.username"), "Empty username error mismatch");
        Assert.assertTrue(loginPage.isUsernameFieldDisplayed(), "User should remain on the login page");
    }

    @Test(priority = 2, dataProvider = "invalidCredentials", groups = {"regression", "negative"})
    @Story("Invalid credentials")
    @Severity(SeverityLevel.CRITICAL)
    @Description("Verify login with invalid or blank-password credentials is rejected with the matching error")
    public void verifyLoginWithInvalidCredentials(String username, String password, String expectedErrorKey) {
        boolean loggedIn = loginPage.login(username, password).waitForSuccessfulLogin();
        Assert.assertFalse(loggedIn, "Login unexpectedly succeeded for username: " + username);
        Assert.assertEquals(loginPage.getErrorMessage(), ConfigReader.get(expectedErrorKey), "Login error message mismatch");
        Assert.assertTrue(loginPage.isPasswordFieldDisplayed(), "Password field should remain displayed after failed login");
    }
}
