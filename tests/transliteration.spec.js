import { test, expect } from '@playwright/test';

const scenarios = [
    // Positive functional test cases
    { id: 'Pos_Fun_0001', input: 'mama adha kaeema hadhanavaa.', expected: 'මම අද කෑම හදනවා.' },
    { id: 'Pos_Fun_0003', input: 'oyaa enavaanam api movie balamu', expected: 'ඔයා එනවානම් අපි movie බලමු' },
    { id: 'Pos_Fun_0004', input: 'oyaa adha vaeda karanavadha?', expected: 'ඔයා අද වැඩ කරනවද?' },
    { id: 'Pos_Fun_0005', input: 'vahaama phone eka ganna.', expected: 'වහාම phone එක ගන්න.' },
    { id: 'Pos_Fun_0006', input: 'mama dhaen vaeda karanavaa.', expected: 'මම දැන් වැඩ කරනවා.' },
    { id: 'Pos_Fun_0007', input: 'mata adha yanna baehae.', expected: 'මට අද යන්න බැහැ.' },
    { id: 'Pos_Fun_0008', input: 'karuNaakaralaa mata podi help ekak karanna puLuvandha?', expected: 'කරුණාකරලා මට පොඩි help එකක් කරන්න පුළුවන්ද?' },
    { id: 'Pos_Fun_0009', input: 'anee eeka mata dhenna', expected: 'අනේ ඒක මට දෙන්න' },
    { id: 'Pos_Fun_0010', input: 'hari hari lassanayi ', expected: 'හරි හරි ලස්සනයි' },
    { id: 'Pos_Fun_0011', input: 'mata help onee', expected: 'මට help ඔනේ' },
    { id: 'Pos_Fun_0012', input: 'heta api friend kenek hamuvenavaa.', expected: 'හෙට අපි friend කෙනෙක් හමුවෙනවා.' },
    { id: 'Pos_Fun_0013', input: 'api adha class yamu', expected: 'අපි අද class යමු' },
    { id: 'Pos_Fun_0014', input: 'api Colombo yanna plan karanavaa.', expected: 'අපි Colombo යන්න plan කරනවා.' },
    { id: 'Pos_Fun_0015', input: 'Zoom meeting ekak thiyennee.', expected: 'Zoom meeting එකක් තියෙන්නේ.' },
    { id: 'Pos_Fun_0016', input: 'mama email ekak send karalaa WhatsApp message ekak dhaanavaa.', expected: 'මම email එකක් send කරලා WhatsApp message එකක් දානවා.' },
    { id: 'Pos_Fun_0017', input: 'mata Rs. 2500 vithara thiyenne.', expected: 'මට Rs. 2500 විතර තියෙන්නෙ.' },
    { id: 'Pos_Fun_0018', input: '25/12/2025 api yamu.', expected: '25/12/2025 අපි යමු.' },
    { id: 'Pos_Fun_0019', input: 'sugar gram 500 oonee.', expected: 'sugar gram 500 ඕනේ.' },
    { id: 'Pos_Fun_0020', input: 'ela vaedak machan.', expected: 'එල වැඩක් මචං.' },
    { id: 'Pos_Fun_0021', input: 'mama gedhara yanavaa.\oyaa enavadha?', expected: 'මම ගෙදර යනවා.\ඔයා එනවද?' },
    { id: 'Pos_Fun_0022', input: 'mama adha vaeda inne oyaa enne kavadhdha?', expected: 'මම අද වැඩ ඉන්නේ ඔයා එන්නෙ කවද්ද?' },
    { id: 'Pos_Fun_0023', input: 'mama iiyee shop giyaa.', expected: 'මම ඊයේ shop ගියා.' },
    { id: 'Pos_Fun_0024', input: 'mata OTP eka email karanna.', expected: 'මට OTP එක email කරන්න.' },

    // Negative functional test cases
    { id: 'Neg_Fun_0001', input: 'asdfghjkl', expected: 'No meaningful Sinhala conversion' },
    { id: 'Neg_Fun_0002', input: '%%%$$$', expected: 'No Sinhala output should be generated' },
    { id: 'Neg_Fun_0003', input: 'mmm gedhr ynvmama adha happy 😊', expected: 'Sinhala text without emoji conversion' },
    { id: 'Neg_Fun_0004', input: 'Please send the report tomorrow', expected: 'Sinhala conversion not applicable' },
    { id: 'Neg_Fun_0005', input: 'u r gr8', expected: 'Incorrect or no Sinhala output' },
    { id: 'Neg_Fun_0006', input: 'mamaaaaaaaa yannnnnnnaaaaa', expected: 'Incorrect Sinhala transliteration' },
    { id: 'Neg_Fun_0007', input: 'Mama GeDhArA YaNaVaA', expected: 'Consistent Sinhala conversion expected' },
    { id: 'Neg_Fun_0008', input: 'mama $$$ gedhara yanavaa', expected: 'Symbols should be ignored or removed' },
    { id: 'Neg_Fun_0009', input: 'mama yanavaa', expected: 'Normalized spacing expected' },
    { id: 'Neg_Fun_0010', input: '  こんにちは', expected: ' No Sinhala conversion' },

    // UI test case
    { id: 'Pos_UI_0001', input: 'mama gedhara yanavaa', expected: 'Sinhala output should be cleared automatically when the Singlish input field is cleared' },
];

test.describe('SwiftTranslator Automation', () => {

    test.setTimeout(180000); // 3 minutes total timeout

    for (const data of scenarios) {
        test(`Test Case ${data.id}`, async ({ page }) => {
            // FIX 1: Use domcontentloaded to avoid waiting for slow ads
            await page.goto('https://www.swifttranslator.com/', { waitUntil: 'domcontentloaded' });

            const normalize = (value) => {
                const text = (value ?? '').replace(/\r\n/g, '\n').trim();
                const withoutTitle = text.replace(/^Sinhala\s*\n?/i, '');
                return withoutTitle.trimEnd();
            };

            const getSinhalaPanelOutput = async () => {
                return await page.evaluate(() => {
                    const containsSinhala = (text) => /[\u0D80-\u0DFF]/.test(text);
                    const isVisible = (element) => {
                        const style = window.getComputedStyle(element);
                        if (style.display === 'none' || style.visibility === 'hidden' || style.opacity === '0') return false;
                        const rect = element.getBoundingClientRect();
                        return rect.width > 0 && rect.height > 0;
                    };

                    const rightEdge = window.innerWidth / 2;
                    const candidates = Array.from(document.querySelectorAll('body *'))
                        .filter((element) => {
                            if (!(element instanceof HTMLElement)) return false;
                            if (!isVisible(element)) return false;
                            if (element.tagName === 'SCRIPT' || element.tagName === 'STYLE') return false;
                            if (element.closest('textarea')) return false;
                            const rect = element.getBoundingClientRect();
                            return rect.left >= rightEdge;
                        })
                        .map((element) => {
                            const text = element.innerText ?? '';
                            return { element, text };
                        })
                        .filter((item) => item.text && containsSinhala(item.text));

                    let bestText = '';
                    let bestScore = -1;

                    for (const item of candidates) {
                        const text = item.text;
                        const sinhalaCount = (text.match(/[\u0D80-\u0DFF]/g) || []).length;
                        const score = sinhalaCount * 10 + Math.min(text.length, 500);
                        if (score > bestScore) {
                            bestScore = score;
                            bestText = text;
                        }
                    }

                    return bestText;
                });
            };

            const visibleTextareas = page.locator('textarea:visible');
            const textareaCount = await visibleTextareas.count();

            let inputField = visibleTextareas.first();
            let outputField = visibleTextareas.last();

            if (textareaCount >= 2) {
                const firstIsReadOnly = await visibleTextareas.first().evaluate((el) => el.readOnly || el.disabled);
                const lastIsReadOnly = await visibleTextareas.last().evaluate((el) => el.readOnly || el.disabled);

                if (!firstIsReadOnly && lastIsReadOnly) {
                    inputField = visibleTextareas.first();
                    outputField = visibleTextareas.last();
                } else if (firstIsReadOnly && !lastIsReadOnly) {
                    inputField = visibleTextareas.last();
                    outputField = visibleTextareas.first();
                } else {
                    inputField = visibleTextareas.nth(0);
                    outputField = visibleTextareas.nth(1);
                }
            }

            await inputField.waitFor({ state: 'visible' });
            
            await inputField.fill('');
            await inputField.pressSequentially(data.input, { delay: 15 });

            // Wait for conversion/output
            await expect.poll(async () => normalize(await getSinhalaPanelOutput()), { timeout: 15000 }).not.toBe('');

            const actualOutputRaw = await getSinhalaPanelOutput();
            const actualOutput = normalize(actualOutputRaw);
            const expectedOutput = normalize(data.expected);
            const pass = actualOutput === expectedOutput;

            console.log(`\n-----------------------------------`);
            console.log(`TC ID: ${data.id}`);
            console.log(`INPUT: ${data.input}`);
            console.log(`EXPECTED: ${data.expected}`);
            console.log(`ACTUAL: ${actualOutputRaw}`);
            console.log(`STATUS: ${pass ? 'PASS' : 'FAIL'}`);
            console.log(`-----------------------------------`);
            
            expect(actualOutput).toBe(expectedOutput);
        });
    }

    test('Pos_UI_0002: Sinhala output clears when Singlish input is cleared', async ({ page }) => {
        await page.goto('https://www.swifttranslator.com/', { waitUntil: 'domcontentloaded' });

        const normalize = (value) => {
            const text = (value ?? '').replace(/\r\n/g, '\n').trim();
            const withoutTitle = text.replace(/^Sinhala\s*\n?/i, '');
            return withoutTitle.trimEnd();
        };

        const getSinhalaPanelOutput = async () => {
            return await page.evaluate(() => {
                const containsSinhala = (text) => /[\u0D80-\u0DFF]/.test(text);
                const isVisible = (element) => {
                    const style = window.getComputedStyle(element);
                    if (style.display === 'none' || style.visibility === 'hidden' || style.opacity === '0') return false;
                    const rect = element.getBoundingClientRect();
                    return rect.width > 0 && rect.height > 0;
                };

                const rightEdge = window.innerWidth / 2;
                const candidates = Array.from(document.querySelectorAll('body *'))
                    .filter((element) => {
                        if (!(element instanceof HTMLElement)) return false;
                        if (!isVisible(element)) return false;
                        if (element.tagName === 'SCRIPT' || element.tagName === 'STYLE') return false;
                        if (element.closest('textarea')) return false;
                        const rect = element.getBoundingClientRect();
                        return rect.left >= rightEdge;
                    })
                    .map((element) => {
                        const text = element.innerText ?? '';
                        return { element, text };
                    })
                    .filter((item) => item.text && containsSinhala(item.text));

                let bestText = '';
                let bestScore = -1;

                for (const item of candidates) {
                    const text = item.text;
                    const sinhalaCount = (text.match(/[\u0D80-\u0DFF]/g) || []).length;
                    const score = sinhalaCount * 10 + Math.min(text.length, 500);
                    if (score > bestScore) {
                        bestScore = score;
                        bestText = text;
                    }
                }

                return bestText;
            });
        };

        const visibleTextareas = page.locator('textarea:visible');
        const textareaCount = await visibleTextareas.count();

        let inputField = visibleTextareas.first();
        let outputField = visibleTextareas.last();

        if (textareaCount >= 2) {
            const firstIsReadOnly = await visibleTextareas.first().evaluate((el) => el.readOnly || el.disabled);
            const lastIsReadOnly = await visibleTextareas.last().evaluate((el) => el.readOnly || el.disabled);

            if (!firstIsReadOnly && lastIsReadOnly) {
                inputField = visibleTextareas.first();
                outputField = visibleTextareas.last();
            } else if (firstIsReadOnly && !lastIsReadOnly) {
                inputField = visibleTextareas.last();
                outputField = visibleTextareas.first();
            } else {
                inputField = visibleTextareas.nth(0);
                outputField = visibleTextareas.nth(1);
            }
        }
        
        await inputField.fill('mama gedhara yanavaa');
        await expect.poll(async () => normalize(await getSinhalaPanelOutput()), { timeout: 15000 }).not.toBe('');
        await inputField.fill('');
        await expect.poll(async () => normalize(await getSinhalaPanelOutput()), { timeout: 15000 }).toBe('');
    });
});