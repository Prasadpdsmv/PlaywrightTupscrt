# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: apiTesting.spec.ts >> api get testing
- Location: tests\apiTesting.spec.ts:4:5

# Error details

```
TypeError: Cannot read properties of undefined (reading 'title')
```

# Test source

```ts
  1  | import{test, expect} from '@playwright/test';
  2  | import { json } from 'node:stream/consumers';
  3  | 
  4  | test('api get testing', async({request}) => {
  5  | 
  6  |     const response=await request.get('https://jsonplaceholder.typicode.com/posts');
  7  | 
  8  |     expect(( response).status()).toBe(200);
  9  | 
  10 |     console.log('type of respone is :'+typeof response);
  11 | 
  12 |     expect(( response).ok).toBeTruthy();
  13 | 
  14 | 
  15 |     const responseBody= await response.json();
  16 | 
  17 |     console.log('type of response body '+typeof responseBody);
  18 | 
> 19 |     console.log('_________ Response Body_______'+responseBody.body.title)
     |                                                                    ^ TypeError: Cannot read properties of undefined (reading 'title')
  20 | 
  21 | 
  22 |      const responseString= JSON.stringify(responseBody, null, 2);
  23 | 
  24 |     console.log('the string of response body '+ responseString);
  25 | 
  26 | 
  27 | 
  28 | } );
```