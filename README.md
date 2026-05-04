# IT23415690 - Playwright Test Automation Project

## Project Overview
This is a comprehensive Playwright test automation project for testing the **SwiftTranslator** application. The project includes 34 automated test cases (24 positive functional tests, 10 negative functional tests, and 1 UI test) written in JavaScript using the Playwright framework.

## Test Scope
The test suite validates the SwiftTranslator functionality including:
- **Positive Functional Tests (24)**: Valid Singlish to Sinhala transliteration scenarios
- **Negative Functional Tests (10)**: Invalid inputs and edge cases
- **UI Tests (1)**: User interface behavior validation

## Project Structure
```
├── tests/
│   └── transliteration.spec.js       # Main test file with 34+ test cases
├── playwright.config.js               # Playwright configuration
├── package.json                       # Project dependencies
├── playwright-report/                 # HTML test reports (generated after test runs)
├── test-results/                      # Detailed test result artifacts
└── README.md                          # This file
```

## Prerequisites
Before running the tests, ensure you have the following installed:
- **Node.js** (v14 or higher) - [Download](https://nodejs.org/)
- **npm** (included with Node.js)
- **Git** - [Download](https://git-scm.com/)

## Installation & Setup

### Step 1: Clone the Repository
```bash
git clone https://github.com/Methin-Hansana/IT23415690-Assignment1.git
cd IT23415690-Assignment1
```

### Step 2: Install Dependencies
```bash
npm install
```

This will install:
- `@playwright/test@^1.58.0` - Playwright test framework
- `@types/node@^25.0.10` - Node.js type definitions

### Step 3: Verify Installation
To verify that Playwright browsers are installed correctly:
```bash
npx playwright install
```

## Running the Tests

### Run All Tests
```bash
npx playwright test
```

### Run Tests in Headed Mode (with browser UI visible)
```bash
npx playwright test --headed
```

### Run Tests on a Specific Browser
```bash
npx playwright test --project=chromium
```

### Run a Specific Test File
```bash
npx playwright test tests/transliteration.spec.js
```

### Run a Specific Test Case
```bash
npx playwright test -g "Test Case Pos_Fun_0001"
```

### Run Tests with Debug Mode
```bash
npx playwright test --debug
```

### Run Tests in UI Mode (Interactive)
```bash
npx playwright test --ui
```

## Viewing Test Results

### View HTML Report
After running tests, view the detailed HTML report:
```bash
npx playwright show-report
```

The HTML report will open automatically, displaying:
- Test execution status (Passed/Failed)
- Screenshots of test steps
- Video recordings of test execution
- Detailed trace information

### Test Result Artifacts
Test results are automatically saved in the `test-results/` directory, including:
- Screenshots for each test step
- Video recordings of test execution
- Detailed test traces

## Test Configuration Details

The project is configured with the following settings (in `playwright.config.js`):

| Setting | Value | Purpose |
|---------|-------|---------|
| **Test Directory** | `./tests` | Location of test files |
| **Workers** | 1 | Tests run sequentially (one at a time) |
| **Headless Mode** | false | Browser window is visible during test execution |
| **Slow Motion** | 1000ms | 1-second delay between actions for better observability |
| **Reporter** | html | Generates HTML test report |
| **Trace** | On | Records detailed execution traces |
| **Video** | On | Records video of test execution |
| **Screenshot** | On | Captures screenshots at each step |
| **Browsers** | Chromium | Primary browser for testing |

## Test Case Summary

### Positive Functional Tests (24)
These tests verify correct behavior with valid Singlish inputs:
- Basic sentences: `mama adha kaeema hadhanavaa.` → `මම අද කෑම හදනවා.`
- Mixed content: `oyaa enavaanam api movie balamu` → `ඔයා එනවානම් අපි movie බලමු`
- Special formatting: `mama email ekak send karalaa WhatsApp message ekak dhaanavaa.` → `මම email එකක් send කරලා WhatsApp message එකක් දානවා.`
- And 21 more test scenarios...

### Negative Functional Tests (10)
These tests verify proper handling of invalid inputs:
- Random characters: `asdfghjkl` - Should not produce Sinhala output
- Symbols: `%%%$$$` - Should be ignored or handled appropriately
- Special characters and emojis: `mmm gedhr ynvmama adha happy 😊`
- Non-Singlish text: `Please send the report tomorrow`
- And 6 more edge case scenarios...

### UI Tests (1)
- Verification that Sinhala output is cleared when input is cleared

## Troubleshooting

### Issue: `npm: command not found`
**Solution**: Ensure Node.js and npm are installed correctly. Verify by running `node --version` and `npm --version`.

### Issue: `Playwright browsers not found`
**Solution**: Run the installation command:
```bash
npx playwright install
```

### Issue: Tests are timing out
**Solution**: The test timeout is set to 180 seconds (3 minutes). If tests consistently timeout, check:
- Internet connection
- Browser speed/performance
- System resources (RAM, CPU)

### Issue: "Failed to connect to browser"
**Solution**: Try clearing Playwright cache and reinstalling:
```bash
rm -rf ~/.cache/ms-playwright  # macOS/Linux
rmdir /s %USERPROFILE%\.cache\ms-playwright  # Windows
npx playwright install
```

## Continuous Integration / CI

This project is configured to work with GitHub Actions. When pushing to the repository:
- Tests automatically run with retry logic (2 retries on CI)
- HTML reports are generated
- Artifacts are stored for review

## Technologies Used

- **Playwright**: ^1.58.0 - Cross-browser automation framework
- **Node.js**: JavaScript runtime
- **npm**: Package manager

## Repository
- **Repository URL**: https://github.com/Methin-Hansana/IT23415690-Assignment1.git
- **Visibility**: Public (accessible for marking)

## Author
Student ID: IT23415690

## License
ISC

## Additional Resources

- [Playwright Official Documentation](https://playwright.dev/)
- [Playwright API Reference](https://playwright.dev/docs/api/class-test)
- [SwiftTranslator](https://www.swifttranslator.com/)

## Support & Contact

For issues or questions regarding this test automation project, please refer to the repository's issues section.

---

**Last Updated**: May 4, 2026  
**Project Version**: 1.0.0
