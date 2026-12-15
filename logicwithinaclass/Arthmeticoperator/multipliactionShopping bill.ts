/*Create a class called ShoppingBill. Expected output:Product price: 100,Quantity: 3,Total bill: 300
- Take product price as number.
- Take quantity as number.
- Calculate the total bill.
- Print the total bill.*/
class ShoppingBill1
{
    cart(productprice:number,quantity:number):number
    {
      let totalbill1:number=productprice*quantity
      return totalbill1

    }
}
let obj=new ShoppingBill1();
let totalbill:number=obj.cart(100,3)
console.log("totalbill is" +totalbill)