class welcomeperson{
    partyinvitation(personame:string,isinvited:boolean)
    {
        if(isinvited==true)
            {
                console.log(personame+"is invited to the party")

            }
        else
            {
                console.log(personame+"is not invited to the party")

            }
        
    }
}
let party=new welcomeperson();
party.partyinvitation("swathi",true)
party.partyinvitation("sneha",false)
