import React, {useState, useEffect, useRef} from 'react'

const Hook = () => {
    const [count,setCount] =useState(0);
    let val = useRef(0);
    let btnRef = useRef();

    function handleIncrement(){
        val.current=val.current+1;
        console.log(val.current);
        setCount(count+1);
    }
    useEffect(() =>{
        console.log("first render")
    })
    function changeColor(){
        btnRef.current.style.backgroundColor = "red";
        btnRef.current.style.color = "white";
        
    }
  return (
    <div>
        <p>count:{count}</p>
      <button ref={btnRef} onClick={(handleIncrement)}>Increment</button> <br /> <br />
      <button onClick={(changeColor)}>Change Color Button</button>
    </div>
  )
}

export default Hook
