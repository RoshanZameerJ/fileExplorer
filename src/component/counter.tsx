import React, {useState,useEffect} from "react";

const Counter =()=>{
    const [count,setCount] = useState(0);
    const [item,setItem] = useState(''); // will take string
    const [todo,setTodo] = useState([]); 
    console.log(todo)
    //setList([...todo,list]);
    const handleSubmit =()=>{
        if(item.trim() === "") return ;
        setTodo([item,...todo]);
        setItem("");
        }
        // useEffect(()=>{
        //     fetch(''),
        //     .then(res => res.json())
        //     .then(data =>{})
        // })
    return(
<div>
    <div>
    <h1>Counter:{count}</h1>
        <button onClick={() =>setCount(count +1)}> + </button>
        <button onClick={() =>setCount(count -1)}> - </button>
    </div>
    {/* <div>
        <h3>Todo</h3>
        <input type="text" value={item} onChange={(e)=> setItem(e.target.value)} />
<button onClick={handleSubmit}>Add</button>
{todo.map((i, ind) => (
    <li key={ind}>{i}</li>

))}

    </div> */}
    <div>

    </div>
</div>
    );

}
export default Counter;