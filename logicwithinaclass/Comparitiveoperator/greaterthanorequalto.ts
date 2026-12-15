/*Scenario 5: Exam result
- Pass marks as a parameter.
- If marks are greater than or equal to 40, print Pass.
- Otherwise, print Fail.
Expected output:Marks: 75
Result: Pass*/
class examresult
{
    passmarkseligibility(passmarkseligibility:number)
    {
        if(passmarkseligibility>=40)
        {
            console.log("student got pass with this marks:"+passmarkseligibility)
        }
        else
        {
            console.log("student did not pass with this marks:"+passmarkseligibility)


        }      
    }
}
let ex=new examresult();
ex.passmarkseligibility(75)

