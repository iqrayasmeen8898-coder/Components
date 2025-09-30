
import { useState } from 'react'
function StateHook(){
    const [count,setCount ]=useState(0);
    return(
        <div>
            <h1>Count: {count}</h1>
            <button onClick={()=>setCount(count+1)}>Update Counter</button>
        </div>
    )
}
export default StateHook;