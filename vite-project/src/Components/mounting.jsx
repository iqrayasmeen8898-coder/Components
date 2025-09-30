import { useState, useEffect } from "react"

function Welcome(){
    const [message]= useState("Hello,World!")
    useEffect(() => {
        console.log("componentDidMount (runs once after first render)");
    }, []);
    return <h1>{message}</h1>
}
export default Welcome;