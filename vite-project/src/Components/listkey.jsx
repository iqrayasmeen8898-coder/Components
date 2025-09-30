function Fruitslist(){
     const fruits=["apple","orange","mango","grapes"];
     return(
        <ul>
            {fruits.map((fruit,index)=>(
                <li key={index}>{fruit}</li>
            ))}
        </ul>
     );

}
export default Fruitslist;