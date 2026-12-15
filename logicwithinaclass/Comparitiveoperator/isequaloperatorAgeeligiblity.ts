/*Age eligibility

Create a class called AgeEligibility.
- Pass age as a parameter.
- Check whether the person is eligible to vote.
- Voting age is 18.
Expected output:
Age 20: Eligible to vote
Age 15: Not eligible to vote*/
class AgeEligibility
{
    personeligiblitytovote(age:number)
    {
        if(age=18)
        {
            console.log("person is eligible to vote")
        }
        console.log("person is not eligible to vote")

    }
}
let ae=new AgeEligibility();
ae.personeligiblitytovote(18)