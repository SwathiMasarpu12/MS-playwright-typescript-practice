/*Electricity billing: Print electricity units from 1 to 100. 
If units are above 50, print "High consumption"; otherwise, print "Low consumption".*/
class Electricitybilling
{
    consumption()
    {
        for(let units:number=1;units<=100;units++)
        {
            console.log(/*"electricity unit is"+*/units)
        if(units>=50)
        {
            console.log("high consumption is with"+units)
        }
        else
        {
            console.log("low consumption is with"+units)

        }
    }

    }   
}
let obj=new Electricitybilling();
obj.consumption();