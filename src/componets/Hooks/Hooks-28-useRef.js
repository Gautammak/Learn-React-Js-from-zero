
import React,{useEffect} from "react";

function FocusInput() {
    const inputRef = React.useRef(null)

    useEffect(() => {
        inputRef.current.focus()
    }, [])


    return (
        <div>
            <input ref={inputRef} type="text"/>
        </div>
    )
}

export default FocusInput;