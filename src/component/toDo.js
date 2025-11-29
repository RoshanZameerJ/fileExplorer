import { useState } from "react";

const Todo = () => {
    const [item, setItem] = useState("");
    const [todo, setTodo] = useState([]);

    const addTodo = () => {
        if (item.trim() === "") return;
        setTodo([...todo, item]);
        setItem("");
    };

    return (
        <>
            <input
                type="text"
                value={item}
                onChange={(e) => setItem(e.target.value)}
            />
            <button onClick={addTodo}>Add</button>


            <ul>
                {todo.map((t, index) => (
                    <li key={index}>{t}</li>
                ))}
            </ul>
        </>


    );
};

export default Todo;
