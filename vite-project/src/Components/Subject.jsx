import {  useContext } from "react"
import Subjectcontext  from "./contextdata"

function Subject(){
    const subject=useContext(Subjectcontext)
    return(
       
        <div style={{backgroundColor:"pink", padding:10}}>
            <h1>College</h1>
            <h1>Subject is:{subject}</h1>
          
        </div>
    )
}
export default  Subject