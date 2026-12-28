# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: ui\saucedemo.spec.js >> Verify E2E for SauceDemo
- Location: tests\ui\saucedemo.spec.js:7:1

# Error details

```
Error: locator.fill: value: expected string, got number
```

# Page snapshot

```yaml
- generic [ref=e3]:
  - generic [ref=e4]:
    - banner [ref=e5]:
      - generic [ref=e6]:
        - generic [ref=e7]:
          - button "Open Menu" [ref=e8] [cursor=pointer]
          - img "Open Menu" [ref=e9]
        - generic [ref=e10]: Swag Labs
        - button "Cart, 2 items" [ref=e13]:
          - generic [ref=e14]: "2"
      - generic [ref=e15]: "Checkout: Your Information"
    - main [ref=e17]:
      - form "Checkout information" [ref=e19]:
        - generic [ref=e20]:
          - textbox "First Name" [ref=e22]: ravi
          - textbox "Last Name" [active] [ref=e24]: teja
          - textbox "Zip/Postal Code" [ref=e26]
        - generic [ref=e28]:
          - button "Cancel" [ref=e29] [cursor=pointer]
          - button "Continue" [ref=e30] [cursor=pointer]
  - contentinfo [ref=e31]:
    - list [ref=e32]:
      - listitem [ref=e33]:
        - link "X" [ref=e34] [cursor=pointer]:
          - /url: https://x.com/saucelabs
      - listitem [ref=e35]:
        - link "Facebook" [ref=e36] [cursor=pointer]:
          - /url: https://www.facebook.com/saucelabs
      - listitem [ref=e37]:
        - link "LinkedIn" [ref=e38] [cursor=pointer]:
          - /url: https://www.linkedin.com/company/sauce-labs/
    - generic [ref=e39]: © 2026 Sauce Labs. All Rights Reserved. Terms of Service | Privacy Policy
```

# Test source

```ts
  1  | 
  2  | import {expect} from "@playwright/test"
  3  | 
  4  | 
  5  | export class CheckoutPage {
  6  | 
  7  |     constructor(page){
  8  |         this.page = page
  9  |         this.checkoutBtn = page.locator('[name="checkout"]')
  10 |         this.fNameField = page.locator('[id="first-name"]')
  11 |         this.lNameField = page.locator('[id="last-name"]')
  12 |         this.postalField = page.locator('[id="postal-code"]')
  13 |         this.continueBtn = page.locator('[id="continue"]')
  14 |         this.finishBtn  = page.locator('[name="finish"]')
  15 |     }   
  16 | 
  17 | 
  18 |     async clickCheckout(){
  19 |         await this.checkoutBtn.click()
  20 |     }
  21 | 
  22 |     async verifyURL1(){
  23 |         await expect(this.page).toHaveURL(/checkout-step-one/)
  24 |     }
  25 | 
  26 |     async fillDetails(fName, lName, pin){
  27 |         await this.fNameField.fill(fName)
  28 |         await this.lNameField.fill(lName)
> 29 |         await this.postalField.fill(pin)
     |                                ^ Error: locator.fill: value: expected string, got number
  30 | 
  31 |     }
  32 | 
  33 |     async  clickContinue(){
  34 |         await this.continueBtn.click()
  35 |     }
  36 | 
  37 |     async verifyURL2(){
  38 |         await expect(this.page).toHaveURL(/checkout-step-two/)
  39 |     }
  40 | 
  41 |     async finishButton(){
  42 |         await this.finishBtn.click()
  43 |     }
  44 | 
  45 |     async takeScreenshot(){
  46 |         await this.page.screenshot({path : "images/" + "saucedemo.png"})
  47 |     }
  48 | 
  49 | }
  50 | 
  51 | 
  52 | 
  53 | 
  54 | 
  55 | 
  56 | 
  57 | 
  58 | 
  59 | 
  60 | 
  61 | 
  62 | 
  63 | 
  64 | 
  65 | 
  66 | 
  67 | 
```