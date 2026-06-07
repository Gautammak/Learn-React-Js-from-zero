import React from "react";

function IntervalHookCounter() {
    const [count, setCount] = React.useState(0)

    const tick = () => {
        setCount(prevCount => prevCount + 1)
    }

    React.useEffect(() => {
        function doSomething() {
            console.log('do something')
        }
        const interval = setInterval(tick, 1000)
        return () => {
            clearInterval(interval)
        }
    }, [count])
    return (
        <div>
            {count}
        </div>
    )
}

export default IntervalHookCounter;