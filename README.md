# Corto Automation Framework for Technical Test

A combined **UI and API** test automation framework built with **Playwright** and **TypeScript**.

---

## Prerequisites

- [Node.js](https://nodejs.org/) v16 or higher

Verify:
```bash
node -v
npm -v
```

---

## Project Structure

```
demoqa-combined/
├── playwright.config.ts          # Single config for both UI and API
├── package.json
├── tsconfig.json
├── .env.example                  # Copy to .env for API credentials
│
├── pages/                        # UI Page Object Model classes
│   ├── WelcomePage.ts            # Home page navigation
│   └── elements/
│       ├── TextBoxPage.ts
│       ├── RadioButtonPage.ts
│       ├── ButtonsPage.ts
│       ├── CheckBoxPage.ts
│       └── DynamicPropertiesPage.ts
│
├── api/                          # API client classes
│   ├── AuthAPI.ts                # POST /auth
│   ├── BookingAPI.ts             # CRUD /booking
│   └── PingAPI.ts                # GET /ping
│
├── fixtures/
│   └── base-test.ts              # Custom test with injected API clients
│
├── types/
│   └── booking-types.ts          # TypeScript interfaces for API payloads
│
├── utils/
│   └── test-data-factory.ts      # Generates random booking data with Faker
│
└── tests/
    ├── ui/                       # UI tests (run under 'ui' project)
    │   ├── navigation.spec.ts
    │   ├── textbox.spec.ts
    │   ├── radiobutton.spec.ts
    │   ├── buttons.spec.ts
    │   ├── checkbox.spec.ts
    │   └── dynamic-properties.spec.ts
    │
    └── api/                      # API tests (run under 'api' project)
        ├── ping/
        │   └── health-check.spec.ts
        ├── auth/
        │   └── create-token.spec.ts
        ├── booking/
        │   ├── create-booking.spec.ts
        │   ├── get-booking.spec.ts
        │   ├── get-booking-ids.spec.ts
        │   ├── update-booking.spec.ts
        │   └── delete-booking.spec.ts
        └── e2e/
            └── booking-workflow.spec.ts
```

---

## Setup

### 1. Install dependencies
```bash
npm install
```

### 2. Install Playwright browsers (needed for UI tests)
```bash
npx playwright install chromium
```

### 3. Set up environment variables (optional)
```bash
cp .env.example .env
```
The `.env` file holds credentials for the Restful Booker API. The defaults (`admin` / `password123`) work out of the box, so this step is only needed if you want to override them.

---

## Running Tests

### Run everything (UI + API)
```bash
npm test
```

### Run only UI tests
```bash
npm run test:ui
```

### Run only API tests
```bash
npm run test:api
```

### Run UI tests with visible browser
```bash
npm run test:headed
```

### Run a specific test file
```bash
npx playwright test tests/api/booking/create-booking.spec.ts
npx playwright test tests/ui/textbox.spec.ts
```

### Run a specific test by name
```bash
npx playwright test -g "creates a booking and returns booking ID"
npx playwright test -g "fill and submit form"
```

### View test report
```bash
npm run report
```

---

## How the Config Works

`playwright.config.ts` defines **two projects** — `ui` and `api` — each pointing to a different `testDir` and `baseURL`:

```ts
projects: [
  {
    name: 'ui',
    testDir: './tests/ui',
    use: {
      baseURL: 'https://demoqa.com',   // UI site
      headless: true,
      ...devices['Desktop Chrome'],
    },
  },
  {
    name: 'api',
    testDir: './tests/api',
    use: {
      baseURL: 'https://restful-booker.herokuapp.com',  // API
      extraHTTPHeaders: { Accept: 'application/json' },
    },
  },
],
```

This means:
- `npm run test:ui` only runs files under `tests/ui/`
- `npm run test:api` only runs files under `tests/api/`
- `npm test` runs both

---

## Framework Design

### UI — Page Object Model

Each page has its own class with locators and action methods. Tests call these methods, keeping them clean and readable.

```
Test  →  calls methods on  →  Page class  →  interacts with  →  Browser
```

---

## Test Coverage

### UI Tests (`tests/ui/`)

| File | What It Tests |
|---|---|
| `navigation.spec.ts` | Each card on the home page navigates to the correct URL |
| `textbox.spec.ts` | Form fill, submit, and output verification |
| `radiobutton.spec.ts` | Yes and Impressive radio button selection |
| `buttons.spec.ts` | Single click, double click, right click |
| `checkbox.spec.ts` | Home checkbox selects all items |
| `dynamic-properties.spec.ts` | Button that appears after 5 seconds |

### API Tests (`tests/api/`)

| File | What It Tests |
|---|---|
| `ping/health-check.spec.ts` | API returns 201 when healthy |
| `auth/create-token.spec.ts` | Token generated for valid creds; reason returned for invalid |
| `booking/create-booking.spec.ts` | Create booking, verify response fields and deposit values |
| `booking/get-booking.spec.ts` | Retrieve by ID, 404 for missing, data consistency |
| `booking/get-booking-ids.spec.ts` | List all IDs, filter by name, empty result for unknown |
| `booking/update-booking.spec.ts` | Update fields with token, verify persistence |
| `booking/delete-booking.spec.ts` | Delete booking, confirm 404 afterwards |
| `e2e/booking-workflow.spec.ts` | Full lifecycle: create → read → update → delete |

---

## Troubleshooting

### Compilation Issues
If you encounter TypeScript compilation errors or missing dependencies:
```bash
npm install
```

Make sure all dependencies in `package.json` are installed. The project uses:
- `@playwright/test` — Test runner and browser automation
- `@faker-js/faker` — Test data generation
- TypeScript and related dev dependencies

---

## Credits

This project was created with AI assistance for:
- **XPath and locator discovery** — AI analysis of DOM structures to find optimal selectors
- **README documentation** — Structured and comprehensive documentation of the framework

---