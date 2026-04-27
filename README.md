# 🛒 Amazon Automation Tests (Playwright)

## 📌 Overview

This project contains automated test cases for Amazon using Playwright.
The tests simulate real user behavior such as searching for products, extracting prices, and adding items to the cart.

---

## 🚀 Features

* 🔍 Search for products (iPhone & Samsung Galaxy)
* 💰 Extract and print product price
* 🛒 Add product to cart
* ⚡ Parallel test execution
* 🌐 (Optional) Run tests on LambdaTest Cloud

---

## 🧪 Test Cases

### ✅ Test Case 1

* Navigate to Amazon
* Search for **iPhone**
* Select a product
* Print price in console
* Add to cart

### ✅ Test Case 2

* Navigate to Amazon
* Search for **Samsung Galaxy**
* Select a product
* Print price in console
* Add to cart

---

## ⚙️ Tech Stack

* Playwright
* JavaScript (Node.js)

---

## 📂 Project Structure

```
amazon-automation/
│
├── tests/
│   └── amazon.spec.js
│
├── playwright.config.js
├── package.json
├── README.md
```

---

## 🛠️ Setup Instructions

### 1. Clone the repository

```bash
git clone <your-repo-link>
cd amazon-automation
```

### 2. Install dependencies

```bash
npm install
```

### 3. Install Playwright browsers

```bash
npx playwright install
```

---

## ▶️ Run Tests

```bash
npx playwright test --workers=2
```

✔ Tests will run in **parallel**
✔ Browser will open automatically
✔ Prices will be printed in console

---

## 🧠 Key Implementation Details

* Used **parallel execution** via Playwright config
* Implemented **robust product selection** (skips items without price)
* Handled **new tab navigation**
* Added **error handling** for stability
* Included **explicit waits** for dynamic Amazon UI

---

## 🌐 Run on LambdaTest (Bonus)

### Set environment variables:

**Windows (PowerShell):**

```bash
setx LT_USERNAME "your_username"
setx LT_ACCESS_KEY "your_access_key"
```

### Run tests:

```bash
npx playwright test
```

Tests will execute on **LambdaTest cloud browsers** with:

* Video recording 🎥
* Logs 📄
* Cross-browser support 🌍

---

## ⚠️ Notes

* Amazon UI is dynamic and may show popups or captchas.
* Additional waits are included to improve test stability.
* Tests are designed to handle real-world scenarios.

---


## ⭐ Submission

* GitHub Repository: https://github.com/anshi78/amazon-automation
* Includes:

  * Source code
  * Parallel execution
  * README documentation
  * (Optional) LambdaTest integration


