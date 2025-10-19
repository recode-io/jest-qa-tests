# jest-qa-tests
A demo project with Jest + TypeScript API automation 

Hi 👋 This is a **learning/portfolio project** showcasing automation with **Jest** and **TypeScript**. It covers web testing using public demo resources:

- [DummyJson](https://dummyjson.com/docs)
– may be expanded with additional checks or pipelines in the future


> ⚠️ Note: I **do not own** these sites; they are used for testing purposes only. Some checks are omitted to focus on automation skills.

---

## Features

### SauceDemo
- User login scenarios: valid, invalid, locked-out  
- Inventory & cart: random selection, item details, sorting, quantities  
- Full successful order flow including checkout pages: personal info, summary validation, price checks, and order completion  
- Logging of steps and results for clarity

---

## Setup

```bash
git clone <repo-url>
cd <repo>
npm init -y
npm install --save-dev jest ts-jest @types/jest typescript
npm install axios
````

---

## Running Tests

```bash
npx jest          # run all tests
npm test          # alternative run all tests
```
