/*Scenario 1: Family details (Easy)
- Create a class Grandfather.
- Create a method grandfatherDetails() that prints grandfather's name.
- Create a class Father that inherits from Grandfather.
- Add a method fatherDetails() that prints father's name.
- Create a class Son that inherits from Father.
- Add a method sonDetails() that prints son's name.
- Create an object of Son and call all three methods.*/
class Grandfather
{
    public grandfathername:string="xyz"
    grandfatherDetails()
    {
        console.log("Grandfather name is "+this.grandfathername)
    }

}
class Father extends Grandfather
{
    public fathername:string="ABC"
    fatherDetails()
    {
        console.log("father name is "+this.fathername)
    }
}
class son extends Father
{
    public sonname:string="abc" 
    sonDetails()
    {
        console.log("son name is "+this.sonname)
    }

}
let obj:son=new son();
obj.grandfatherDetails();
obj.fatherDetails();
obj.sonDetails();