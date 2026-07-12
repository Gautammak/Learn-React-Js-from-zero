import React, { useEffect, useState } from "react";
import useDocTitle from "./Hooks-31-useDocTitle";

function DocTitleOne() {
    const [count, setCount] = useState(0)

    useDocTitle(count)

    // useEffect(() => {
    //     document.title = `Count  ${count}`
    // }, [count])

    return (
        <div>
            <button onClick={() => setCount(count + 1)}>Count - {count}</button>
        </div>
    )
}

export default DocTitleOne;