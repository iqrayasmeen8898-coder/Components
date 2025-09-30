

import React from "react";


const Navbar=({adjective,getAdjective})=>{
    console.log("app is rendered")
    return(
        <div>
            <h1>Navbar</h1>
            {adjective}Navbar  

            <button onClick={()=>getAdjective()}>Change me </button>      
            </div>
    );
}
export default Navbar;