/*Scenario 8: Account status
- Pass account status as a boolean.
- Use the NOT operator.
- If account status is false, print Account is inactive.
- If account status is true, print Account is active.*/

class Accountstatus
{
    checkingAccountstatus1(status:boolean)
    {
        if(!status)
        {
            console.log("account is active")
        }
        else
        {
            console.log("account is not active")

        }
    }

}
let as=new Accountstatus();
as.checkingAccountstatus1(true);
as.checkingAccountstatus1(false);
