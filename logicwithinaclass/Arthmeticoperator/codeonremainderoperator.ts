/*Scenario 3: Remainder

A teacher has 25 chocolates and wants to distribute them equally among 4 students.

Find how many chocolates remain.

Expected output:
Remaining chocolates: 1*/
class teacherhas25choclates
{
    distribute(choclates:number,students:4):number
    {
        let remain:number=choclates%4
        return remain

    }


}
let tc=new teacherhas25choclates();
let Remaining:number=tc.distribute(25,4)
console.log("Reamaining choclates are:"+Remaining)