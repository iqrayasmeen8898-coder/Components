

import { useState } from "react";
function Event(){
    const [count, setCount]= useState(0);
    const handleClick=()=>{
        setCount(count+1);
    }
    return(
        <div>
            <h1>Count: {count}</h1>
            <button onClick={handleClick}>Update Counter</button>
        </div>
    )
}
export default Event;