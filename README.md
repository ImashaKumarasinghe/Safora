# Safora QA Engineering Assignment – Part 2 Automation

## Framework Used

* Playwright (JavaScript)
* Node.js
* Chromium Browser

## Project Objective

This project automates selected scenarios for the Safora Contact Us page.

Target URL:

https://safora.se/en/contact.html

The automation focuses on validating user interaction, form behavior, and input validation.

---

## Features Tested

| Test ID | Scenario                                       |
| ------- | ---------------------------------------------- |
| TC-01   | Verify Contact page loads correctly            |
| TC-02   | Verify user can fill all form fields           |
| TC-03   | Verify empty form cannot be submitted          |
| TC-04   | Verify invalid email format handling           |
| TC-05   | Verify reCAPTCHA prevents automated submission |

---

## Project Structure

```text
Safora-QA-Assignment/
│
├── safora_contact_form.spec.js
├── README.md
├── screenshots/
├── package.json
├── node_modules/
```

---

## Prerequisites

Install the following:

* Node.js (v18 or newer)
* Visual Studio Code
* Playwright Framework

---

## Installation Steps

### Step 1: Initialize Project

```bash
npm init -y
```

### Step 2: Install Playwright

```bash
npm install --save-dev @playwright/test
```

### Step 3: Install Browser Dependencies

```bash
npx playwright install chromium
```

### Step 4: Create Screenshot Folder

```bash
mkdir screenshots
```

---

## Running Tests

Run tests with visible browser:

```bash
npx playwright test safora_contact_form.spec.js --headed
```

Run tests headless:

```bash
npx playwright test safora_contact_form.spec.js
```

Generate HTML report:

```bash
npx playwright show-report
```

---

## Screenshot Evidence

Test execution screenshots are automatically stored inside:

```text
screenshots/
```

---

## Notes and Limitations

Safora Contact Us page includes Google reCAPTCHA.

Since reCAPTCHA is designed to block automated bots, this automation intentionally does not bypass CAPTCHA.

Instead, testing focuses on:

* Form interaction
* Field validation
* Invalid input handling
* User flow verification

---

## Author

Imasha Kumarasinghe
QA Engineering Internship Assignment
31 May 2026
