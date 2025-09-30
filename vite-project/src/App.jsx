import {  useEffect, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import { createElement } from 'react'
// import Counter from './Components/counter'
import './App.css'
import Welcome from './Components/mounting'
import Count from './Components/updating '
import Unmounting from './Components/unmounting'
import Fruitslist from './Components/listkey'
import Greeting from './Components/rendringprop'
import Ref from './Components/ref'
import Event from './Components/events'
import Counter from './Components/HOC'
import useToggle from './Components/customHook'
import toggleValue from './Components/customHook'
import StateHook from './Components/useStateHook'
import { useRef } from 'react'
import { useMemo } from 'react'
import Navbar from './Components/callback'
import useCallback from './Components/callback'
import Input from './Components/inputfield'
import  React,{useReducer} from  'react'
import College from './Components/college'
import Subjectcontext from './Components/contextdata'
            // Functional components
// function App() {
  
//   // alert(sum())

//   return (
//     <div>
//     <h1>Hello, welcome to React Functional Component!{sum()}</h1>
//     <Fruit/>
//     <Color/>
//     </div>
//   )
// }
// function Fruit(){
//   return(
//   <h1>Apple</h1>
//   )
// }
// function sum(){
//   return 10+10
// }
// function Color(){
//   return(
//     <h1>Red Color</h1>
//   )
// }
// export default App;

            //  JSX
// function App(){
//   const userName = "Santosh";
//   let x=20;
//   let y=30;
//   return(
//     <>
//     <h1>Hello, welcome to React JSX{userName}</h1>
//     <h1>{10+20+30}</h1>
//     <h1>{x*y}</h1>
//     <button onClick={()=>alert("Clicked")}>Click</button>
//     </>
//   )
// }

// export default App;
// function App(){
//   return(
//     <div className='rootDiv'>Other div</div>
//   )
// }
// export default App;

    // without JSX
    // function App(){
    //    return createElement("div",{id:"rootDiv"}, createElement("h1",{class:"h1 tag"},"Heading Tag"))
    // }
    // export default App;

                            //  Exercise
    // function App(){
      // function callFunc(){
      //   alert("Function called")
      // }
      // const userName="Anil sidhu Todos"
      // return(
      //   <>
      //   <h1>{userName}</h1>
      //   <img src="https://reactjs.org/logo-og.png" alt="React Logo" />
      //   <ul>
      //     <li>Todo 1</li>
      //     <li>Todo 2</li>
      //     <li>Todo 3</li>
      //   </ul>
        /* <button onClick={()=>alert("Clicked")}>Click</button> */
        /* <button onClick={ callFunc}>Click</button>
        </>
      )
    }
    export default App; */

    // function App(){
    //   const name="Anil Sidhu";
    //   const userobj={
    //     name:"Anil",
    //     email:"j9H4R@example.com",
    //     age:20
    //   }
    //   const userArray=["Anil","Sidhu","Anil Sidhu"]
    //   let x=10;
    //   let y=20;
    //   let path="https://reactjs.org/logo-og.png"
    //   function fruit(){
    //     return"Apple"
    //   }
    //   function  sum(a,b){
    //     return a+b
    //   }
    //   function operation(a,b,op){
    //     if(op=="+"){
    //       return a+b
    //     }
    //     else if(op=="-"){
    //       return a-b
    //     }
    //     else {
    //       return a*b
       
    //   }
    // }
    //   return(
    //     <div>
    //     <h1>{name}</h1>
    //     <h1>{x+y}</h1>
    //     <h1>{fruit()}</h1>
    //     <h1>{sum(100,10)}</h1>
    //     <h1>{operation(10,20,"+")}</h1>
    //     <h1>{userobj.name}</h1>
    //     <h1>{userobj.email}</h1>
    //     <h1>{userArray[2]}</h1>
    //     <input type="text"  value={name} id={name}/>
    //     <img src={path} />
        
    //     </div>
    //   )
    // }
    // export default App;
    // State
    // function App(){
    //   const[fruit,setfruit]=useState("Apple")
    //   const handlefruit=()=>{
    //     setfruit("Banana")
    //   }
    //   return(
    //     <div>
    //     <h1>state in React JS</h1>
    //     <h1>{fruit}</h1>
    //     <button onClick={handlefruit}>Change fruit Name</button>
    //     <Counter/>
    //     </div>
    //   )
    // }
    // export default App;
 
    // function App(){
    //   return(
    //     <div>
    //       <h1>Mounting LifeCycle</h1> 
    //        <Count/>
    //       <Welcome/>
    //       <Unmounting/>
    //       <Fruitslist/>
    //        <h1>Rendring Props</h1>
    //        <Greeting  name="Anil" />
    //        <Greeting  name="Ali" />
    //        <Greeting  name="Alizay" />
    //        <Ref/>
    //        <Event/>
    //     </div>
    //   )
    // }
    // export default App;

    // function App(){
    //   return(
    //     <div>
    //       <h1>HOC</h1>
    //       <Counter/>
    //     </div>
    //   );
    // }
    //  function Counter(){
    //   const [count, setCount] = useState(0)
    //   return (
    //     <div>
    //       <h1>Counter: {count}  </h1>
    //       <button onClick={() => setCount(count + 1)}>button  Counter</button>
    //     </div>
    //   )
    //  }
    //  export default App;
    //  function App(){
    //   return(
    //     <div>
    //       <h1>HOC</h1>
    //       <Counter/>
    //     </div>
    //   );
    // }
    // export default App;
    // function App(){
    //   const [show, setShow] = useToggle(false)
    //    console.log(show);
    //   return(
    //     <div>

    //     <button onClick={toggleValue}>Toggle heading</button>
    //     <button>Hide heading</button>
    //     <button>Show heading</button>
    //     {/* <h1>Custom  Hooks</h1> */}
    //     {
    //       show?<h1>Custom  Hooks</h1>:null
    //     }
    //     </div>
    //   );
    // }
    // export default App;
    // function App(){
    //   return(
    //     <div>
    //       <h1>Custom  Hooks</h1>
    //       <StateHook/>
    //     </div>
    //   );
    // }
    // export default App;


    // function App(){
    //   const [count,setCount]=useState(0);
    //   const [data,setData]=useState(0);
    //   useEffect(() => {
    //     callOnce();
    //   // }, []);
    //     counterFunction();
    //   }, [ count]);

    //    function  callOnce (){
    //     console.log("callOnce  function called");
    //    }
    //   //  callOnce();
    //    function counterFunction(){
    //     console.log("counterFunction  function called",count);
    //    }
    //   return(
    //     <div>
    //       <h1> UseEffect  Hooks</h1>
    //       <button onClick={()=>setCount(count+1)}>useEffect</button>
    //       <button onClick={()=>setData(data+1)}>useEffect</button>
          
    //     </div>
    //   );
    // }
    // export default App;


    // function App(){
    //   const inputRef=useRef();
    //   const handleFocus=()=>{
    //     console.log(inputRef);
    //     inputRef.current.focus();
    //   }
    //   return(
    //     <div>
    //       <h1>useRef</h1>
    //       <input  ref={inputRef} type="text"  placeholder='Enter your name'></input>
    //       <button onClick={handleFocus}>Focus on input field</button>
    //     </div>
    //   )
    // }
    // export default App;

    // function App(){
    //   const [count, setCount] = useState(0)
    //   const [items, setItems] = useState([0])
    //   const multiMemo=useMemo(function multiCount(){
    //     console.log("multiCount",count);
    //     return count*2;
    //     },[count]);
      
    //   return(
    //     <div>
    //       <h1>useMemo</h1>
    //       <h2>multi count: {multiMemo}</h2>
    //       <h3> count item:{items}</h3>
    //       <button onClick={() => setCount(count + 1)}>Update count </button>
    //       <button onClick={()=> setItems(items + 1)}>update item</button>
    //     </div>
    //   )
    // }
    // export default App;

    // function App(){
    //   const [items, setItems] = useState([0])
    //   return(
    //     <div>
    //       <h1>Items</h1>
    //       <h2>count items:{items}</h2>
    //       <button onClick={()=>setItems(items+1)}>Update Items</button>
    //     </div>
    //   );
    // }
    // export default App;
    // function App(){
    //   const [count, setCount] = useState(0)
    //   const [adjective, setAdjective] = useState("Second")
    //   const getAdjective=useCallback(()=>{
    //     return "another"
    //   },[] );
    
    //   return (
    //     <div>
    //       <Navbar adjective= {"Second"} getAdjective={getAdjective}/>
    //       <h1>useCallback</h1>
    //       <h2>Adjective: {adjective}</h2>
    //       <button onClick={()=>setAdjective(adjective+1)}>Update adjective</button>
    //     </div>
    //   )

    // }
    // export default App;


    // function APP() {
    //   return (
    //     <div>
    //       <h1>Input Data</h1>
    //       <Input/>
    //     </div>
    //   );
      
    // }
    // export default APP;
    //  const emptyData={
    //   name: ' ',
    //   Age: "",
    //   email: "",
    //   city: "",
    //   address: ""
    //  }
    //  const reducer=(data,action)=>{
    //    console.log( data,action);
    //  }
    // function App(){
    // const[state,dispatch]=useReducer(reducer,emptyData)
    // console.log(state);
    //   return (
    //     <div>
    //       <h1>Use Reducer</h1>
    //       <input type="text" onChange={(event)=>dispatch({ val:event.target.value,type:"name"})} placeholder='Enter your name'></input>
    //       <br></br>
    //         <input type="text"  onChange={(event)=>dispatch({ val:event.target.value,type:"Age"})}placeholder='Enter your Age'></input>
    //         <br></br>
    //         <input type="text"  onChange={(event)=>dispatch({ val:event.target.value,type:"email"})}placeholder='Enter your email'></input>
    //         <br></br>
    //         <input type="text"  onChange={(event)=>dispatch({ val:event.target.value,type:"city"})}placeholder='Enter your city'></input>
    //         <br></br>
    //         <input type="text" onChange={(event)=>dispatch({ val:event.target.value,type:"addres"})} placeholder='Enter your addres'></input>
    //         <br></br>
    //         <button>Add Details</button>
    //     </div>
      
        
       
    //   );
    // }
    // export default App;


    function App() {
      const[subject,setSubject]=useState("Maths")
      return (
        <div style={{backgroundColor:"yellow", padding:10}}>
          <Subjectcontext.Provider value={subject}>
            <select  value={subject} onChange={(event)=>setSubject(event.target.value)}>
            <option value="">Select subject</option>
              <option value="Maths">Maths</option>
              <option value="English">English</option>
              <option value="Science">Science</option>
            </select>
          <h1>useContext</h1>
          <button onClick={()=>setSubject("")}>Clear subject</button>
        <College/>
        </Subjectcontext.Provider>  
        </div>
      );
      
    }
    export default App;