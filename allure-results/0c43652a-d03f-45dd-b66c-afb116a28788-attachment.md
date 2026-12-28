# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: datadriven\readDataFromExcel.spec.js >> Read Data From Excel wrong_user
- Location: tests\datadriven\readDataFromExcel.spec.js:36:1

# Error details

```
Error: locator.fill: value: expected string, got undefined
```

# Page snapshot

```yaml
- generic [ref=e3]:
  - generic [ref=e4]: Swag Labs
  - main [ref=e5]:
    - form "Login" [ref=e9]:
      - textbox "Username" [active] [ref=e11]: wrong_user
      - textbox "Password" [ref=e13]
      - button "Login" [ref=e15] [cursor=pointer]
    - generic [ref=e17]:
      - generic [ref=e18]:
        - heading "Accepted usernames are:" [level=4] [ref=e19]
        - text: standard_userlocked_out_userproblem_userperformance_glitch_usererror_uservisual_user
      - generic [ref=e20]:
        - heading "Password for all users:" [level=4] [ref=e21]
        - text: secret_sauce
```

# Test source

```ts
  1  | 
  2  | import { expect } from "@playwright/test"
  3  | 
  4  | export class LoginPage {
  5  | 
  6  |     constructor(page){
  7  |         this.page = page
  8  | 
  9  |         this.usernameField = page.locator('[id="user-name"]')
  10 |         this.passwordField = page.locator('[id="password"]')
  11 |         this.loginButton   = page.locator('[id="login-button"]')
  12 |         this.errorMsg      = page.locator('[data-test="error"]')
  13 | 
  14 |     }
  15 | 
  16 |     async navigate(){
  17 |         await this.page.goto(process.env.UI_BASEURL)
  18 |     }
  19 | 
  20 |     async enterUsername(user){
  21 |         await this.usernameField.fill(user)
  22 |     }
  23 | 
  24 |     async enterPassword(pass){
> 25 |         await this.passwordField.fill(pass)
     |                                  ^ Error: locator.fill: value: expected string, got undefined
  26 |     }
  27 | 
  28 |     async clickLoginBtn(){
  29 |         await this.loginButton.click()
  30 |     }
  31 | 
  32 |     async loginUser(user, pass){
  33 |         await this.enterUsername(user)
  34 |         await this.enterPassword(pass)
  35 |         await this.clickLoginBtn()
  36 |     }
  37 | 
  38 |     async verifyURL(){
  39 |         await expect(this.page).toHaveURL(/inventory/)
  40 |     }
  41 | 
  42 |     async verifyError(){
  43 |       const errorText =  await this.errorMsg.textContent()
  44 |       console.log(errorText)
  45 | 
  46 |       await expect(this.errorMsg).toHaveText(errorText)
  47 |     }
  48 | }
  49 | 
  50 | 
  51 | 
```