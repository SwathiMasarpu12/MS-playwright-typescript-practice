/*Scenario:-
Create a parent class called Employee.
1. Declare employeeName as a private property.
2. Declare employeeSalary as a protected property.
3. Create a child class called PermanentEmployee.
4. Try accessing both properties inside the child class.
5. Observe which property gives an error.*/
class employee
{
    private employeeName:string="Moneyheist"
    protected employeeSalary:number=500000


}
class PermanentEmployee extends employee
{
    accessing()
    {
        /*this.employeeName:string="Moneyheist"*/
        this.employeeSalary=500000

    }
    
}