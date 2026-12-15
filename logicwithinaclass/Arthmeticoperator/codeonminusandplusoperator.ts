/*Scenario 2: Employee salary
- Basic salary = 30000
- Bonus = 5000
- Deduction = 2000
- Calculate the final salary.
Expected output:
Final salary: 33000*/
class Employeesalary
{
    Deduction(Basicsalary:number,Bonus:number,Deduction:number):number
    {
        let finalsalary:number=Basicsalary+Bonus-Deduction;
        return finalsalary

    }

}
let es:Employeesalary=new Employeesalary();
let fs:number=es.Deduction(30000,5000,2000)
console.log("final salary is"+fs)