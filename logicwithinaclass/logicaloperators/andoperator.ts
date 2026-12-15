/*Scenario 6: Login validation

A user can log in only when:
- Username is correct (true).
- Password is correct (true).
Use the AND operator.

Expected output:Login successful*/
class Loginvalidation
{
    successfuluserlogin(username:string,password:string)
    {
        if(username&&password)
        {
            console.log("user is able to do login successfully")
        }
        else
        {
            console.log("user is not able to do login successfully")

        }
    }

}
let lv=new Loginvalidation();
lv.successfuluserlogin("true","false")