/*Scenario 1: Employee details (Beginner)
- Create a parent class Employee.
- Declare properties: name, employeeId.
- Create a method displayEmployeeDetails().
- Create a child class PermanentEmployee.
- Inherit the parent class.
- Add a property salary.
- Create a method displaySalary().
- Create an object and call both methods.*/
class displayEmployeeDetails
{
    public name:string="swathi"
    public employeeId:number=1642675
    displayEmployeeDetails()
    {
        console.log("Employee name is "+this.name)
        console.log("Employee employee id  is "+this.employeeId)
    }

}
class PermanentEmployee extends displayEmployeeDetails
{
    public salary:number=500000
    displaySalary()
    {
        console.log("Employee salary is "+this.salary)
        
    }  

}
let obj:PermanentEmployee=new PermanentEmployee();
obj.displayEmployeeDetails();
obj.displaySalary();