function personstatuscheckinorg(personstatus:string,status:boolean)
{
    if(status==true)
    {
        console.log(personstatus + " is having active status")
    }
    else
    {
        console.log(personstatus + " is not having active status")
    }
}
personstatuscheckinorg("swathi",true)
personstatuscheckinorg("Rajesh",false)

