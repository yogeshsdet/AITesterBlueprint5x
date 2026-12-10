# Functional Test Plan: VWO Login Module

> **Conventions used in this document**
> - **[Requirement]**: comes directly from the approved requirements (R1–R5).
> - **[Recommendation]**: a proposed criterion or practice. It is not an approved requirement.
> - **Requires clarification**: the behavior is not specified. Do not assume an expected result.

---

## 1. Test Plan ID and Title

| Field | Value |
|---|---|
| **Test Plan ID** | TP-VWO-LOGIN-001 |
| **Title** | Functional Test Plan: Login Module (app.vwo.com / app.wingify.com) |
| **Version** | 0.1 (Draft for review) |
| **Prepared by** | QA Engineer |
| **Date** | 2026-12-10 |
| **Status** | Draft |

### Approved Requirements (Baseline)

| ID | Requirement |
|---|---|
| R1 | Registered users can log in with valid credentials. |
| R2 | Invalid credentials must not grant access and must display an error. |
| R3 | Email and password are mandatory. |
| R4 | Successful login opens the authenticated dashboard. |
| R5 | Invalid login displays the error message: **"Your email, password, IP address or location did not match"** |

---

## 2. Objective

Verify that the Login module meets approved requirements R1–R5. Specifically, confirm that:

1. Registered users with valid credentials can log in and reach the authenticated dashboard (R1, R4).
2. Invalid credentials never grant access and always show the approved error message (R2, R5).
3. Email and password are enforced as mandatory fields (R3).
4. The dashboard cannot be accessed without a successful login (R2, R4).

---

## 3. Scope

### 3.1 In Scope

| # | Area | Requirement Ref |
|---|---|---|
| 1 | Login with valid email and password | R1 |
| 2 | Login with invalid email, invalid password, or both | R2, R5 |
| 3 | Mandatory field validation (empty email, empty password, both empty) | R3 |
| 4 | Redirection to the authenticated dashboard after successful login | R4 |
| 5 | Display of the approved error message on invalid login | R5 |
| 6 | Dashboard access control: no access without a successful login | R2, R4 |

### 3.2 Out of Scope

| # | Area | Reason |
|---|---|---|
| 1 | Password rules (length, complexity, character set) | Not defined in requirements. Requires clarification. |
| 2 | Account lockout / rate limiting after repeated failed attempts | Not defined in requirements. Requires clarification. |
| 3 | Session timeout and "Remember me" behavior | Not defined in requirements. Requires clarification. |
| 4 | Forgot password / password reset flow | Separate module; not in requirements. |
| 5 | Sign-up / registration | Separate module. |
| 6 | SSO, social login, 2FA/MFA | Not in requirements. |
| 7 | IP address / location-based access restrictions | Error message mentions IP/location, but no rules are defined. Requires clarification. |
| 8 | Performance, load, and security/penetration testing | Non-functional; outside this functional plan. |
| 9 | Logout | Not in requirements. |
| 10 | Localization of the error message | Not in requirements. |

---

## 4. Test Approach

| Aspect | Approach |
|---|---|
| **Test type** | Functional black-box testing against R1–R5. |
| **Design techniques** | Equivalence partitioning (valid / invalid credentials), boundary checks only where the requirements support them (empty vs. non-empty mandatory fields), and negative testing. |
| **Scenario categories** | Positive, Negative, Boundary. |
| **Execution** | Manual execution for the first cycle. **[Recommendation]** Automate stable positive and negative scenarios for regression after the first cycle passes. |
| **Browsers** | **[Recommendation]** Latest stable Chrome as primary; Firefox, Edge, and Safari as secondary. Final browser matrix: Requires clarification. |
| **Defect management** | Log defects in the team's tracker with steps, expected vs. actual results, environment, and screenshots. **[Recommendation]** Severity levels: Critical / High / Medium / Low. |
| **Traceability** | Each scenario maps to at least one requirement (R1–R5). |
| **Unspecified behavior** | Any behavior not covered by R1–R5 is recorded as "Requires clarification" and is not tested against an assumed expected result. |

---

## 5. Test Scenarios

### 5.1 Positive Scenarios

| ID | Scenario | Test Data | Expected Result | Req |
|---|---|---|---|---|
| TS-P-01 | Log in with valid registered email and valid password | Valid registered user | User is logged in and the authenticated dashboard opens. | R1, R4 |
| TS-P-02 | Verify dashboard is the authenticated view after login | Valid registered user | Dashboard displays authenticated content for the logged-in user. Specific dashboard elements to verify: Requires clarification. | R4 |
| TS-P-03 | Log in by pressing Enter instead of clicking the login button | Valid registered user | Same as TS-P-01. Whether Enter-key submission is supported: Requires clarification. | R1 |

### 5.2 Negative Scenarios

| ID | Scenario | Test Data | Expected Result | Req |
|---|---|---|---|---|
| TS-N-01 | Valid registered email, wrong password | Registered email + incorrect password | Access is not granted. Error: "Your email, password, IP address or location did not match" | R2, R5 |
| TS-N-02 | Unregistered email, any password | Unregistered email + any password | Access is not granted. Same error as TS-N-01. | R2, R5 |
| TS-N-03 | Both email and password invalid | Unregistered email + incorrect password | Access is not granted. Same error as TS-N-01. | R2, R5 |
| TS-N-04 | Invalid email format (e.g., `user@`, `user.com`) | Malformed email + any password | Access is not granted. Whether a format-validation message or the R5 message appears: Requires clarification. | R2 |
| TS-N-05 | Correct password belonging to a different registered user | User A email + User B password | Access is not granted. Same error as TS-N-01. | R2, R5 |
| TS-N-06 | Access dashboard URL directly without logging in | No session | Dashboard is not shown. Redirect target (e.g., login page): Requires clarification. | R2, R4 |
| TS-N-07 | Access dashboard URL after a failed login attempt | Failed login from TS-N-01 | Dashboard is not shown. | R2 |
| TS-N-08 | Password with different letter case from the registered password | Registered email + case-altered password | Access is not granted (passwords are expected to be case-sensitive). Confirmation: Requires clarification. | R2 |

### 5.3 Boundary / Mandatory Field Scenarios

| ID | Scenario | Test Data | Expected Result | Req |
|---|---|---|---|---|
| TS-B-01 | Email empty, password filled | "" + valid password | Login is blocked; mandatory-field validation shown. Exact validation message: Requires clarification. | R3 |
| TS-B-02 | Email filled, password empty | Valid email + "" | Login is blocked; mandatory-field validation shown. Exact message: Requires clarification. | R3 |
| TS-B-03 | Both fields empty | "" + "" | Login is blocked; mandatory-field validation shown for both. Exact message: Requires clarification. | R3 |
| TS-B-04 | Email contains only spaces | "   " + valid password | Whether treated as empty: Requires clarification. Access must not be granted. | R2, R3 |
| TS-B-05 | Password contains only spaces | Valid email + "   " | Whether treated as empty: Requires clarification. Access must not be granted. | R2, R3 |
| TS-B-06 | Valid email with leading/trailing spaces | "  user@x.com  " + valid password | Whether input is trimmed: Requires clarification. | R1 |
| TS-B-07 | Email in different letter case (e.g., `USER@X.COM`) | Case-altered registered email + valid password | Whether email is case-insensitive: Requires clarification. | R1 |
| TS-B-08 | Minimum non-empty input (1 character in each field) | "a" + "a" | Access is not granted; R5 error or validation shown. Which one: Requires clarification. | R2, R3 |

> Minimum/maximum lengths for email and password are **not** defined, so length boundaries beyond "empty vs. non-empty" are not tested. See Open Questions.

### 5.4 Traceability Summary

| Requirement | Scenarios |
|---|---|
| R1 | TS-P-01, TS-P-03, TS-B-06, TS-B-07 |
| R2 | TS-N-01 to TS-N-08, TS-B-04, TS-B-05, TS-B-08 |
| R3 | TS-B-01 to TS-B-05, TS-B-08 |
| R4 | TS-P-01, TS-P-02, TS-N-06 |
| R5 | TS-N-01, TS-N-02, TS-N-03, TS-N-05 |

---

## 6. Environment and Test Data

### 6.1 Test Environment

| Item | Requirement |
|---|---|
| Application URL | app.vwo.com or app.wingify.com. Which URL is the test target: Requires clarification. |
| Environment type | **[Recommendation]** A dedicated QA/staging environment, not production. |
| Browsers | **[Recommendation]** Chrome (latest) primary; Firefox, Edge, Safari secondary. |
| OS | **[Recommendation]** Windows 10/11 and macOS (latest). |
| Network | Stable internet access. IP/location constraints for test machines: Requires clarification. |
| Tools | Defect tracker, test case management tool, screen capture tool. |

### 6.2 Test Data

| Data Set | Description | Used In |
|---|---|---|
| TD-01 | Active registered user: valid email + valid password | TS-P-01 to TS-P-03, TS-B-06, TS-B-07 |
| TD-02 | Second active registered user (for cross-user password test) | TS-N-05 |
| TD-03 | Registered email + incorrect password | TS-N-01, TS-N-08 |
| TD-04 | Unregistered email (never registered) | TS-N-02, TS-N-03 |
| TD-05 | Malformed email strings (`user@`, `user.com`, `@x.com`) | TS-N-04 |
| TD-06 | Empty and whitespace-only values | TS-B-01 to TS-B-05 |
| TD-07 | Single-character values | TS-B-08 |

**[Recommendation]** Test accounts should be dedicated QA accounts, provisioned by the application team, and must not use real customer data. Credentials should be stored securely, not in the test plan.

---

## 7. Entry and Exit Criteria

### 7.1 Entry Criteria [Recommendation]

| # | Criterion |
|---|---|
| 1 | Requirements R1–R5 are approved and baselined. |
| 2 | The login module build is deployed to the test environment. |
| 3 | The test environment is accessible and stable (smoke check passes). |
| 4 | Test accounts (TD-01, TD-02) are created and verified. |
| 5 | Test scenarios are reviewed and approved. |
| 6 | Open questions marked as blockers have been answered (see Section 9). |

### 7.2 Exit Criteria [Recommendation]

| # | Criterion |
|---|---|
| 1 | 100% of planned scenarios are executed. |
| 2 | 100% of positive scenarios (TS-P-*) pass. |
| 3 | No open Critical or High severity defects. |
| 4 | All Medium/Low open defects are reviewed and accepted by the product owner. |
| 5 | Every "Requires clarification" item is either resolved or formally accepted as out of scope. |
| 6 | The test summary report is reviewed and signed off. |

---

## 8. Deliverables

| # | Deliverable | Description |
|---|---|---|
| 1 | Test Plan | This document. |
| 2 | Test Cases | Detailed step-by-step cases derived from Section 5. |
| 3 | Requirements Traceability Matrix | Mapping of R1–R5 to test cases and results. |
| 4 | Test Execution Report | Pass/fail status per test case, with evidence. |
| 5 | Defect Reports | Logged defects with steps, severity, and screenshots. |
| 6 | Test Summary Report | Final summary, metrics, open risks, and recommendation for release. |
| 7 | Clarification Log | Record of open questions and their answers. |

---

## 9. Risks and Open Questions

### 9.1 Risks

| ID | Risk | Impact | Mitigation [Recommendation] |
|---|---|---|---|
| RK-01 | Two URLs (app.vwo.com / app.wingify.com) may behave differently. | Results may not apply to both. | Confirm the target URL; if both are in scope, run the suite on each. |
| RK-02 | Repeated failed logins during negative testing may trigger lockout, CAPTCHA, or IP blocking. | Test accounts or machines blocked; execution delayed. | Confirm lockout rules; keep spare test accounts; coordinate with dev/ops. |
| RK-03 | The R5 error message mentions IP address and location, suggesting additional checks not described in requirements. | Valid users may be denied from certain networks; unexpected failures. | Clarify IP/location rules; document test machine network details. |
| RK-04 | Mandatory-field validation messages are not specified. | Pass/fail for TS-B-* cannot be fully judged. | Get approved validation messages before execution. |
| RK-05 | Shared or unstable test environment. | Flaky or blocked results. | Use a dedicated QA environment; run a smoke check before each cycle. |
| RK-06 | Test accounts unavailable or expired. | Positive scenarios blocked. | Provision accounts before the entry gate; verify them on day 1. |

### 9.2 Open Questions (Requires clarification)

| ID | Question | Affects | Blocker? |
|---|---|---|---|
| Q-01 | Which URL is the test target: app.vwo.com, app.wingify.com, or both? | All | Yes |
| Q-02 | What validation messages appear when email and/or password are empty? | TS-B-01 to TS-B-03 | Yes |
| Q-03 | Is a malformed email rejected by format validation or by the R5 error? | TS-N-04, TS-B-08 | No |
| Q-04 | Are whitespace-only inputs treated as empty? Is input trimmed? | TS-B-04 to TS-B-06 | No |
| Q-05 | Is email matching case-insensitive? Is password case-sensitive? | TS-B-07, TS-N-08 | No |
| Q-06 | Are there password rules (length, complexity)? | Boundary coverage | No |
| Q-07 | Are there min/max length limits for email and password fields? | Boundary coverage | No |
| Q-08 | Is there account lockout, CAPTCHA, or rate limiting after failed attempts? | RK-02, negative tests | Yes |
| Q-09 | What IP address or location rules apply at login? | RK-03 | No |
| Q-10 | Where is an unauthenticated user redirected when opening the dashboard URL? | TS-N-06 | No |
| Q-11 | Which dashboard elements confirm a successful authenticated login? | TS-P-02 | No |
| Q-12 | Is login submission via the Enter key supported? | TS-P-03 | No |
| Q-13 | What is the session timeout, and is "Remember me" in scope? | Out of scope item 3 | No |
| Q-14 | Which browsers and OS versions are officially supported? | Environment | No |

---

*End of Test Plan TP-VWO-LOGIN-001*
