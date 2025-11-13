import React from "react";

const MyChild = React.memo(
    function MyFun({
        onAlert
    }) {
        console.log("Child rendered");

        return (
            <div>
                <h3>
                    Child Component
                </h3>
                <button onClick={onAlert}>
                    Show alert
                </button>
            </div>
        )
    });

export default MyChild;