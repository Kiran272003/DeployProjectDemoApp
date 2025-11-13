import React, { useState, useCallback } from "react";
import MyChild from './MyChild';
export default function Parent() {
    const [count, setCount] = useState(0);

    console.log("Parent rendered");

    // const handleAlert = useCallback(() => {
    //     alert("hello from child");
    // }, []);

    function handleAlert(){
        alert("hello from child");
    }

    return (
        <div>
            <h2>
                count:{count}
            </h2>
            <button onClick={
                () => setCount(count + 1)
            }>
                Increase count
            </button>

            <MyChild onAlert={handleAlert} />
        </div>
    )
}