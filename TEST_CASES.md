# Test Case Documentation

## Overview
This document provides detailed information about all test cases in the SwiftTranslator Playwright automation project.

**Total Test Cases: 34**
- Positive Functional Tests: 24
- Negative Functional Tests: 10

## Test Configuration
- **Test Framework**: Playwright v1.58.0
- **Test Language**: JavaScript (ES6 modules)
- **Target Application**: SwiftTranslator (https://www.swifttranslator.com/)
- **Browser**: Chromium
- **Execution Mode**: Sequential (one test at a time)
- **Test Timeout**: 180 seconds (3 minutes) per test

## Positive Functional Test Cases (24)

These tests verify correct transliteration from Singlish (English phonetic representation) to Sinhala script.

### Pos_Fun_0001
- **Input**: `mama adha kaeema hadhanavaa.`
- **Expected**: `මම අද කෑම හදනවා.`
- **Purpose**: Basic Sinhala sentence transliteration

### Pos_Fun_0002
- **Input**: `oyaa enavaanam api movie balamu`
- **Expected**: `ඔයා එනවානම් අපි movie බලමු`
- **Purpose**: Mixed English and Sinhala content

### Pos_Fun_0003
- **Input**: `oyaa adha vaeda karanavadha?`
- **Expected**: `ඔයා අද වැඩ කරනවද?`
- **Purpose**: Question format with punctuation

### Pos_Fun_0004
- **Input**: `vahaama phone eka ganna.`
- **Expected**: `වහාම phone එක ගන්න.`
- **Purpose**: English loan words with Sinhala text

### Pos_Fun_0005
- **Input**: `mama dhaen vaeda karanavaa.`
- **Expected**: `මම දැන් වැඩ කරනවා.`
- **Purpose**: Time-related expression

### Pos_Fun_0006
- **Input**: `mata adha yanna baehae.`
- **Expected**: `මට අද යන්න බැහැ.`
- **Purpose**: Negative statement

### Pos_Fun_0007
- **Input**: `karuNaakaralaa mata podi help ekak karanna puLuvandha?`
- **Expected**: `කරුණාකරලා මට පොඩි help එකක් කරන්න පුළුවන්ද?`
- **Purpose**: Polite request with diacritical marks

### Pos_Fun_0008
- **Input**: `anee eeka mata dhenna`
- **Expected**: `අනේ ඒක මට දෙන්න`
- **Purpose**: Imperative sentence

### Pos_Fun_0009
- **Input**: `hari hari lassanayi`
- **Expected**: `හරි හරි ලස්සනයි`
- **Purpose**: Positive affirmation

### Pos_Fun_0010
- **Input**: `mata help onee`
- **Expected**: `මට help ඔනේ`
- **Purpose**: Short phrase with English word

### Pos_Fun_0011
- **Input**: `heta api friend kenek hamuvenavaa.`
- **Expected**: `හෙට අපි friend කෙනෙක් හමුවෙනවා.`
- **Purpose**: Future tense expression

### Pos_Fun_0012
- **Input**: `api adha class yamu`
- **Expected**: `අපි අද class යමු`
- **Purpose**: Inclusive imperative

### Pos_Fun_0013
- **Input**: `api Colombo yanna plan karanavaa.`
- **Expected**: `අපි Colombo යන්න plan කරනවා.`
- **Purpose**: Proper noun with plan expression

### Pos_Fun_0014
- **Input**: `Zoom meeting ekak thiyennee.`
- **Expected**: `Zoom meeting එකක් තියෙන්නේ.`
- **Purpose**: Modern terminology (Zoom meeting)

### Pos_Fun_0015
- **Input**: `mama email ekak send karalaa WhatsApp message ekak dhaanavaa.`
- **Expected**: `මම email එකක් send කරලා WhatsApp message එකක් දානවා.`
- **Purpose**: Multiple English loan words

### Pos_Fun_0016
- **Input**: `mata Rs. 2500 vithara thiyenne.`
- **Expected**: `මට Rs. 2500 විතර තියෙන්නෙ.`
- **Purpose**: Currency and numbers

### Pos_Fun_0017
- **Input**: `25/12/2025 api yamu.`
- **Expected**: `25/12/2025 අපි යමු.`
- **Purpose**: Date format preservation

### Pos_Fun_0018
- **Input**: `sugar gram 500 oonee.`
- **Expected**: `sugar gram 500 ඕනේ.`
- **Purpose**: Units and measurements

### Pos_Fun_0019
- **Input**: `ela vaedak machan.`
- **Expected**: `එල වැඩක් මචං.`
- **Purpose**: Colloquial expression

### Pos_Fun_0020
- **Input**: `mama gedhara yanavaa.\oyaa enavadha?`
- **Expected**: `මම ගෙදර යනවා.\ඔයා එනවද?`
- **Purpose**: Escaped newline handling

### Pos_Fun_0021
- **Input**: `mama adha vaeda inne oyaa enne kavadhdha?`
- **Expected**: `මම අද වැඩ ඉන්නේ ඔයා එන්නෙ කවද්ද?`
- **Purpose**: Complex sentence structure

### Pos_Fun_0022
- **Input**: `mama iiyee shop giyaa.`
- **Expected**: `මම ඊයේ shop ගියා.`
- **Purpose**: Past tense with shop (English word)

### Pos_Fun_0023
- **Input**: `mata OTP eka email karanna.`
- **Expected**: `මට OTP එක email කරන්න.`
- **Purpose**: Technical terms (OTP)

## Negative Functional Test Cases (10)

These tests verify that the application handles invalid inputs gracefully without producing incorrect output.

### Neg_Fun_0001
- **Input**: `asdfghjkl`
- **Expected**: `No meaningful Sinhala conversion`
- **Purpose**: Random character string

### Neg_Fun_0002
- **Input**: `%%%$$$`
- **Expected**: `No Sinhala output should be generated`
- **Purpose**: Special character symbols

### Neg_Fun_0003
- **Input**: `mmm gedhr ynvmama adha happy 😊`
- **Expected**: `Sinhala text without emoji conversion`
- **Purpose**: Emoji and malformed text

### Neg_Fun_0004
- **Input**: `Please send the report tomorrow`
- **Expected**: `Sinhala conversion not applicable`
- **Purpose**: Pure English text (not Singlish)

### Neg_Fun_0005
- **Input**: `u r gr8`
- **Expected**: `Incorrect or no Sinhala output`
- **Purpose**: Internet slang/abbreviated text

### Neg_Fun_0006
- **Input**: `mamaaaaaaaa yannnnnnnaaaaa`
- **Expected**: `Incorrect Sinhala transliteration`
- **Purpose**: Repeated character strings

### Neg_Fun_0007
- **Input**: `Mama GeDhArA YaNaVaA`
- **Expected**: `Consistent Sinhala conversion expected`
- **Purpose**: Mixed case input

### Neg_Fun_0008
- **Input**: `mama $$$ gedhara yanavaa`
- **Expected**: `Symbols should be ignored or removed`
- **Purpose**: Symbols within text

### Neg_Fun_0009
- **Input**: `mama yanavaa`
- **Expected**: `Normalized spacing expected`
- **Purpose**: Normalization of spacing

### Neg_Fun_0010
- **Input**: `  こんにちは`
- **Expected**: `No Sinhala conversion`
- **Purpose**: Japanese characters (non-Latin script)

## UI Test Case

### Pos_UI_0001
- **Input**: `mama gedhara yanavaa`
- **Expected**: `Sinhala output should be cleared automatically when the Singlish input field is cleared`
- **Purpose**: UI behavior validation

## Test Execution Strategy

1. **Setup**: Navigate to SwiftTranslator website with `domcontentloaded` wait condition
2. **Input**: Inject test input into the Singlish input field
3. **Execution**: Wait for transliteration to complete
4. **Verification**: Extract Sinhala output from the right panel
5. **Assertion**: Compare actual output with expected output
6. **Cleanup**: Clear the input field and prepare for next test

## Key Testing Techniques

### Dynamic Element Detection
The tests use sophisticated DOM element detection to:
- Identify the Sinhala output panel (right side of the interface)
- Verify element visibility
- Filter elements containing Sinhala characters (Unicode range U+0D80 to U+0DFF)

### Output Normalization
The tests normalize output by:
- Removing title text ("Sinhala")
- Trimming whitespace
- Handling line breaks
- Removing CRLF characters

### Evidence Collection
For each test execution, the following artifacts are collected:
- Screenshots at each step
- Video recording of the entire test
- Detailed execution traces
- HTML report with results

## Running Specific Test Scenarios

To run only positive tests:
```bash
npx playwright test -g "Pos_"
```

To run only negative tests:
```bash
npx playwright test -g "Neg_"
```

To run a specific test:
```bash
npx playwright test -g "Pos_Fun_0001"
```

## Expected Results

**Success**: All 34 test cases should pass with:
- ✓ Positive functional tests: Sinhala output matches expected transliteration
- ✓ Negative functional tests: Application handles invalid input gracefully
- ✓ UI test: Output clears when input is cleared

## Test Execution Time

- Average per test: ~5-10 seconds
- Total test suite: ~3-5 minutes
- With report generation: ~5-7 minutes

## Browser Compatibility

Currently configured for:
- ✓ Chromium (primary)
- ◻ Firefox (can be enabled)
- ◻ WebKit/Safari (can be enabled)

To enable additional browsers, uncomment the browser sections in `playwright.config.js`.

---

**Document Version**: 1.0
**Last Updated**: May 4, 2026
