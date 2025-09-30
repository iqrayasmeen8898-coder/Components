import { useState, useEffect } from "react";

function Count(){
    const [count,setCount]= useState(0);
    useEffect(() => {
        console.log("componentDidUpdate equivalent- count changed:",count);
    }, [count]);
    return(
    <div>

        <h1>{count}</h1>
           <button onClick={()=>setCount(count+1)}>Update Counter</button>
    </div>
    );
}
export default Count;

