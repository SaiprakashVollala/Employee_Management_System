


// import { useState } from "react";

// export function ConditionalRendering() {
//   const [isLoggedIn, setIsLoggedIn] = useState(false);
//   let message;
//     if(isLoggedIn){
//         message =  <h1>Welcome User</h1>
    
//     }
//     else{
//         message = <h1>Please login</h1>
//     }
//     function Set(){
//         setIsLoggedIn(true)
//     }
//   return (
//     <>
//     {message}
//       <button onClick={Set}>Log in</button>
//     </>
//   );
// }
import { useState } from "react";

export function ConditionalRendering() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  return (
    <>
    {/* {isLoggedIn ? <h1>Welcome User</h1> :  <h1>Please login</h1>} */}
    {isLoggedIn &&  <h1>Welcome User</h1>}
      <button onClick={() => setIsLoggedIn(true)}>Log in</button>
    </>
  );
}
