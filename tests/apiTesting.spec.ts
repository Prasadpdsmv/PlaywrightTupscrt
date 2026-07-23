import{test, expect} from '@playwright/test';
import { request } from 'node:https';
import { parse } from 'node:path';
import { json } from 'node:stream/consumers';

//import{fs} from 'fs';
import { writeFile } from 'node:fs';

test('api get testing', async({request}) => {

    const response=await request.get('https://jsonplaceholder.typicode.com/posts');

    expect(( response).status()).toBe(200);

    console.log('type of respone is :'+typeof response);

    expect(( response).ok).toBeTruthy();


    const responseBody= await response.json();

    console.log('type of response body '+typeof responseBody);

    console.log('_________ Response Body_______'+responseBody)

     const titleValue=JSON.stringify(responseBody[1])

     console.log('the array value with index :'+titleValue)


     const responseString= JSON.stringify(responseBody, null, 2);

   // console.log('the string of response body '+ responseString);


} );

test('api testing with put ',{ tag: '@api1' }, async({request}) =>{

   const respone= await request.post('https://automationexercise.com/api/productsList')
   console.log('response of return type : '+typeof respone);
   console.log('the response status code is :  '+ respone.status());
   console.log('the reposnse body from response'+ respone.body());

   const responseBody = await respone.json();
   console.log('after converting to json :'+responseBody.responseCode);
   console.log('after converting to json body :'+responseBody.message);

   const body= JSON.stringify( responseBody);
   console.log('json response after stringyfy:  *********'+body);

   console.log('the next ************')
   console.log(await responseBody)
   console.log('the status code from response body :'+body)

   const jsonObject=JSON.parse(body);
   console.log('json object '+ jsonObject)
   console.log('the response body message : ')



   //console.log(await body.responseCode);

})

test('the get api ', {tag:'@apil2'}, async({request}) =>{

  const response =await request.get('https://automationexercise.com/api/brandsList');

  expect(response.status).toBe(200);

  const responseBody=await response.json();


  // writeFile('./testData/Bands.json',
  //   JSON.stringify(responseBody,)
  // )

  console.log( window.screen.availHeight);

  





})