import React, { useState } from 'react'
function Counter(){
const [count,setcount]=useState({id:'1',name:'hello',age:'14'})



    
    return(
<>

<h1> Counter: {count.id} </h1>
<h2> Counter: {count.name} </h2>
<h3> Counter: {count.age}  </h3>

</>
    );

}
export default Counter