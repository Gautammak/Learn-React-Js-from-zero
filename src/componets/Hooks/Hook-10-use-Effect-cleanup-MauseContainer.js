import React from "react";
import Mouse from "./Hook-9-Run-effect-once-Mmouse";
function MauseContainer() {
    const [display,setDisplay] = React.useState(true)
    return (
        <div>
            <h2>Move the mouse around!</h2>
            <button onClick={() => setDisplay(!display)}>
              toggle display
            </button>
            {display && <Mouse />}
        </div>
    )
}

export default MauseContainer;