# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: api\API.spec.js >> Get all users
- Location: tests\api\API.spec.js:5:1

# Error details

```
SyntaxError: Unexpected token '<', "<!DOCTYPE "... is not valid JSON
```

# Test source

```ts
  1  | 
  2  | import {test, expect, request} from "@playwright/test"
  3  | 
  4  | 
  5  | test("Get all users" , async ()=> {
  6  | 
  7  |     const apiRequest = await request.newContext()
  8  | 
  9  |     const response = await apiRequest.get(process.env.API_BASEURL)
  10 | 
  11 |     //Serialization
> 12 |     const body = await response.json()
     |                  ^ SyntaxError: Unexpected token '<', "<!DOCTYPE "... is not valid JSON
  13 | 
  14 |     console.log(body)
  15 | 
  16 |     //Assert
  17 |     await expect(response.status()).toBe(200)
  18 | 
  19 | })
  20 | 
  21 | 
  22 | 
  23 | 
  24 | 
  25 | 
  26 | 
  27 | 
  28 | 
  29 | 
  30 | 
  31 | 
  32 | 
  33 | 
```