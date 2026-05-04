# Quick Start Guide

## 5-Minute Setup for Running Tests

### Prerequisites
- ✓ Node.js v14+ installed
- ✓ Git installed
- ✓ Internet connection (to access SwiftTranslator)

### Step 1: Clone the Repository (1 minute)
```bash
git clone https://github.com/Methin-Hansana/IT23415690-Assignment1.git
cd IT23415690-Assignment1
```

### Step 2: Install Dependencies (2 minutes)
```bash
npm install
```

### Step 3: Run Tests (1-2 minutes)
```bash
npm test
```

The browser will automatically open and you'll see tests running with:
- Headed mode (browser window visible)
- 1-second delay between each action (for visibility)
- Screenshots, videos, and traces captured

### Viewing Results
After tests complete, view the HTML report:
```bash
npm run test:report
```

---

## Common Commands

| Command | Purpose |
|---------|---------|
| `npm test` | Run all tests (default) |
| `npm run test:headed` | Run with visible browser |
| `npm run test:debug` | Debug mode with inspector |
| `npm run test:ui` | Interactive UI mode |
| `npm run test:report` | Open HTML test report |

---

## What Gets Generated

After running tests, you'll find:
- `playwright-report/` - Full HTML report with details
- `test-results/` - Individual test artifacts (screenshots, videos, traces)

---

## Troubleshooting

| Issue | Solution |
|-------|----------|
| `npm: command not found` | Install Node.js from https://nodejs.org |
| Tests won't start | Run `npx playwright install` |
| Timeout errors | Check internet connection to SwiftTranslator |
| Browser won't open | Check system resources (RAM/CPU) |

---

## What You'll See

✓ 24 positive tests (valid transliteration)
✓ 10 negative tests (invalid input handling)
✓ 1 UI test (output clearing behavior)
✓ Screenshot/video for each test step
✓ Detailed HTML report with all results

---

**For detailed documentation**, see [README.md](README.md)  
**For test details**, see [TEST_CASES.md](TEST_CASES.md)  
**For repository link**, see [GIT_REPOSITORY_LINK.txt](GIT_REPOSITORY_LINK.txt)
