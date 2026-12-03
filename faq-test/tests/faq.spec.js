


const { test, expect } = require("@playwright/test");

const testCases = [
  { name: "Deutsch", question: "Darf ich meinen Hund mitbringen?", expected: "Hunde sind laut Demo-Profil willkommen.", forbidden: "Stellplätze" },
  { name: "Dänisch", question: "Må jeg tage min hund med på campingpladsen?", expected: "Ifølge demoprofilen er hunde velkomne.", forbidden: "pladser til" },
  { name: "Englisch", question: "Can I bring my dog to the campsite?", expected: "Dogs are welcome", forbidden: "pitches" },
  { name: "Norwegisch", question: "Kan jeg ta med hunden min på campingplassen?", expected: "Ifølge demoprofilen er hunder velkomne.", forbidden: "Demoprofilen viser plasser" },
  { name: "Schwedisch", question: "Får jag ta med min hund till campingplatsen?", expected: "Enligt demoprofilen är hundar välkomna.", forbidden: "Demoprofilen visar platser" }
];

for (const testCase of testCases) {
  test(`FAQ AutoTest: ${testCase.name}`, async ({ page }) => {
    await page.goto("http://127.0.0.1:4173/");
    await page.locator("#language-picker").selectOption("de");
    await page.locator("#message-input").fill(testCase.question);
    await page.locator("#chat-form button[type='submit']").click();
    const botReply = page.locator("#messages .message.bot").last();
    await expect(botReply).toContainText(testCase.expected);
    await expect(botReply).not.toContainText(testCase.forbidden);
  });
}

// FAQ100 Phase 1: natürliche Anreise- und Abreisefragen.
const arrivalCases = [
  { lang: "DE", questions: ["Wann können wir einchecken?", "Bis wann müssen wir auschecken?"], expected: ["Der Demo-Check-in ist ab 14:00 Uhr möglich.", "Der Demo-Check-out ist bis 11:00 Uhr vorgesehen."] },
  { lang: "DA", questions: ["Hvornår kan vi tjekke ind?", "Hvornår skal vi tjekke ud?"], expected: ["Demo-indtjekning er fra kl. 14.00.", "Demo-udtjekning er senest kl. 11.00."] },
  { lang: "EN", questions: ["When can we check in?", "When do we have to check out?"], expected: ["Demo check-in is from 2:00 pm.", "Demo check-out is by 11:00 am."] },
  { lang: "NO", questions: ["Når kan vi sjekke inn?", "Når må vi sjekke ut?"], expected: ["I demoen er innsjekking fra kl. 14.00.", "I demoen er utsjekking senest kl. 11.00."] },
  { lang: "SV", questions: ["När kan vi checka in?", "När måste vi checka ut?"], expected: ["I demon är incheckning från kl. 14.00.", "I demon är utcheckning senast kl. 11.00."] }
];

for (const item of arrivalCases) {
  for (const [index, question] of item.questions.entries()) {
    test(`FAQ100 ${item.lang}: ${index === 0 ? "Check-in" : "Check-out"}`, async ({ page }) => {
      await page.goto("http://127.0.0.1:4173/");
      // Deutsche Oberfläche, auch bei fremdsprachigen Fragen.
      await page.locator("#language-picker").selectOption("de");
      await page.locator("#message-input").fill(question);
      await page.locator("#chat-form button[type='submit']").click();
      const botReply = page.locator("#messages .message.bot").last();
      await expect(botReply).toContainText(item.expected[index]);
    });
  }
}




