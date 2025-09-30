import {useState, useEffect} from "react";  
function Unmounting(){
    useEffect(()=>{
        const interval = setInterval(() => {
            console.log("componentDidMount (runs once after first render)");
        }, 5000);
        return ()=> clearInterval(interval);
        console.log("CleanUp Timer stopped");
    }, []);

    return(
        <h1>Unmounting</h1>
    )
}
export default Unmounting;