import React,{useReducer} from 'react';
import ReducerComponentA from './Hooks-22-ReducerComponentA';
import ReducerComponentB from './Hooks-22-ReducerComponentB';
import ReducerComponentC from './Hooks-22-ReducerComponentC';
import ReducerComponentD from './Hooks-22-ReducerComponentD'

export const CountContext = React.createContext();

const initialState = 0;
const reducer = (state , action) => {
    switch(action){
        case 'increment':
            return state + 1
        case 'decrement' :
            return state - 1
        case 'reset':
            return initialState
        default:
            return state
    }
    
}

function ReducerParent(){
  const [count,dispatch] = useReducer(reducer,initialState)
   return(
     <CountContext.Provider value = {{countState : count  ,countDispatch:dispatch}}>
        <div className="App">
          Count - {count}
            <ReducerComponentA/>
            <ReducerComponentB/>
            <ReducerComponentC/>
        </div>
     </CountContext.Provider>
      
   )
}

export default ReducerParent;