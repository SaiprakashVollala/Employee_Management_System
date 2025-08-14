import { useState } from "react";
export function UserStateHook(){
    // const[firstname,setFirstname]=useState('Krishna');
    //const[lastname,setLastname]=useState('Yadav');
    const[user,setUser] = useState({
        firstname:"Krishna",
        lastname:'yadav'
    })
    function User(){
        // setFirstname('Radha')
        //setLastname('Rani')
       setUser({
        firstname:"Govind",
        lastname:'yadava'
       })

    }
    return(
        <>
        <h1>User Details:</h1>
        {/* <p>{firstname}</p> */}
        <p>{user.firstname}</p>
        <p>{user.lastname}</p>
        <button onClick={User}>Update</button>
        </>
    )
}