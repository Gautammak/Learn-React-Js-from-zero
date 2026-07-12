import React, {useContext} from "react";
import { CountContext } from "./Hooks-22-ReducerParent";

function ComponentD() {
    const counteContext = useContext(CountContext)
    return (
    <div>
        Component D- {counteContext.countState}
        <button onClick={() => counteContext.countDispatch('increment')}>Increment</button>
         <button onClick={() => counteContext.countDispatch('decrement')}>Decrement</button>
          <button onClick={() => counteContext.countDispatch('reset')}>Reset</button>
    </div> 
    )
}

export default ComponentD;