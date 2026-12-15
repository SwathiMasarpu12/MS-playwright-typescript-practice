/*checking the person status using only method in a class*/
/*class personstatuscheckinorg1
{
    statuscheck(a:string,b:boolean)
    {
        let b1:boolean=b;
        console.log(a+": is having active status")
        return b1

    }   
}
let obj=new personstatuscheckinorg1();
let obj1:boolean=obj.statuscheck("swathi",true);


/*checking the person status using if and else with in a method in a class*/
class personstatuscheckinorg1
{
    statuscheck(a2:string,b2:boolean)
    {
        if(b2==true)
        {
            console.log(a2+":is having active status")
        }  
        else if(b2==false)
        {
            console.log(a2+":is not having active status")

        }

    }
}
/*console.log(a+": is not having active status")*/
let obj=new personstatuscheckinorg1();
obj.statuscheck("swathi",true);
obj.statuscheck("sneha",false);