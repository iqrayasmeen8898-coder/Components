import { useRef, useState } from "react";

function Ref(){
    const [ count, setCount]= useState (0);
    const RefCount= useRef(0);

    const increaseBoth=()=>{
        setCount(count+1);
        RefCount.current= RefCount.current+1;
    }
    return(
        <div>
            <h1>Count: {count}</h1>
            <h1>RefCount: {RefCount.current}</h1>
            <button onClick={increaseBoth}>Update Both</button>
        </div>
    )   
}
export default Ref;

