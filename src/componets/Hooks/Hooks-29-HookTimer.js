import React,{useState} from "react";

function HookTimer() {
    const [timer, setTimer] = useState(0)
    const intervalRef = React.useRef()
    
    React.useEffect(() => {
        const interval = setInterval(() => {
            setTimer(prevTimer => prevTimer + 1)
        }, 1000)
        return () => {
            clearInterval(interval.current)
        }
    }, [])

    return (
        <div>
            <h1>Timer - {timer}</h1>
            <button onClick={() => clearInterval(intervalRef.current)}>Clear Timer</button>
        </div>
    )
}

export default HookTimer;