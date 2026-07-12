import React, { useMemo } from 'react'

function HooksCounterMemo() {
    const [count, setCount] = React.useState(0)
    const [count2, setCount2] = React.useState(0)

    const increment = () => {
        setCount(count + 1)
    }

    const increment2 = () => {
        setCount2(count2 + 1)
    }
   
    const isEven = useMemo(()  => {
      let i = 0
      while(i<200000000) i++
      return count % 2 === 0
    },[count])
    
  return (
    <div>
    <div> 
        <p>Count: {count}</p>
      <button onClick={increment}>Increment</button>
      <span>{isEven ? 'Even'  : 'Odd' }</span>
    </div>

   
       <p>Count2: {count2}</p>
      <button onClick={increment2}>Increment2</button>
    </div>
  )
}

export default HooksCounterMemo