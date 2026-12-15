/*Scenario 1: Student names
- Create an array to store 5 student names.
- Print all student names.
- Print the total number of students using .length*/
class students
{
    studentnames()
    {
        let names:string[]=["ab","cd","ef","gh","ij"]
        console.log("all the students names are "+names)
        console.log("total numberof students are "+names.length)
        console.log("first student name is "+names[0])
        console.log("last student name is "+names[names.length-1])

    }
}
let obj=new students();
obj.studentnames();
