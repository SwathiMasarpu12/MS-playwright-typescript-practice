/* we need to import test and expert functions from package module.  
test – Used to create and execute test cases.
expect – Used to verify whether the actual result matches the expected result.
package is coming from node modules
test will be having 2 parameters that is title and arrow function where title verify the title of atest and function will be 
having the code
for launching url use page.goto
Interview Question: What is Async and Await in Playwright with TypeScript?
Interview answer:

"In Playwright with TypeScript, we use async and await to handle asynchronous operations.
- async is used before a function to make it asynchronous and return a Promise.
- await is used before a Promise-based operation to wait for that operation to complete before executing the next statement
A Promise is an object that represents the future result of an asynchronous operation. 
It can be in three states: Pending, Fulfilled and Rejected."*/





import {test,expect} from "@playwright/test"
test("title",async ({page})=>
{
     await page.goto("https://www.flipkart.com/");
    let title:string=await page.title();
    console.log(title)
    /*await expect(page).toHaveTitle("/Online Shopping Site/")*/

})




