/*In TypeScript, an interface with data management usually means using an interface to define the structure of 
data and then managing that data through objects, arrays, and methods*/
/*An interface defines the structure which it will be having a properties and their data types that object must follow
/*what data should be present
what data type each property should have*/
/*Always declare the interface before a class
do not use let in class while creating the object for type and assign the values using : instead = and end with ,*/
interface townelectricityBilling
{
  name:string;
  location:string;
  lastmonthburnedunits:number;
  currentmonthburnedunits:number;
  totalunits:number;
  totalbill:number;
}
interface urbanelectricityBilling
{
  name:string;
  location:string;
  lastmonthburnedunits:number;
  currentmonthburnedunits:number;
  totalunits:number;
  totalbill:number;
}
interface ruralelectricityBilling
{
  name:string;
  location:string;
  lastmonthburnedunits:number;
  currentmonthburnedunits:number;
  totalunits:number;
  totalbill:number;
}

class electricitybilling
{
c1:townelectricityBilling=
    {
       name:"swathi",
        location:"town",
        lastmonthburnedunits:800,
        currentmonthburnedunits:500,
        totalunits:800-500,
        totalbill:0,

    }
c2:urbanelectricityBilling=
    {
       name:"sneha",
        location:"Urban",
        lastmonthburnedunits:900,
        currentmonthburnedunits:400,
        totalunits:900-400,
        totalbill:0,

    } 
 c3:ruralelectricityBilling=
    {
       name:"prem",
        location:"rural",
        lastmonthburnedunits:600,
        currentmonthburnedunits:300,
        totalunits:600-300,
        totalbill:0,

    }   
  
calculatebilling(location:string)
{
    if(location=="town"||"urban"||"rural")
    { 
        this.c3.totalunits=this.c3.lastmonthburnedunits-this.c3.currentmonthburnedunits;
        if(this.c3.totalunits>0&&this.c3.totalunits<=200)
        {
           this.c3.totalbill= this.c3.totalunits*5;
           console.log(this.c3.totalbill)
        }
        else if(this.c3.totalunits>200&&this.c3.totalunits<=500)
        {
            this.c3.totalbill= this.c3.totalunits*8;
           console.log(this.c3.totalbill)

        }
        else
        {
            this.c3.totalbill= this.c3.totalunits*10;
           console.log(this.c3.totalbill)

        }
        console.log("Customer name: " + this.c3.name);
            console.log("Location: " + this.c3.location);
            console.log("Total units: " + this.c3.totalunits);
            console.log("Total ruralebbill: " + this.c3.totalbill);

        
    }
}
}
let c1:electricitybilling=new electricitybilling();
c1.calculatebilling("rural")

