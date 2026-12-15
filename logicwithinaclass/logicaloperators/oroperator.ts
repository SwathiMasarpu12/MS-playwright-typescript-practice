/*Scenario 7: Discount eligibility

A customer gets a discount if:
- Age is above 60 OR
- Purchase amount is above 5000.
Use the OR operator.*/
class Discounteligibility
{
    discounteligibility(age:number,Purchaseamount:number)
    {
        if(age>60||Purchaseamount>5000)
        {
            console.log("person is eligible for discount")

        }
        else
        {
            console.log("person is not eligible for discount")

        }
    }

}
let de=new Discounteligibility();
de.discounteligibility(61,500)