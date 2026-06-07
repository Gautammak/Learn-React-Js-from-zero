import React, { Component, useState } from 'react'

function UserEfferctCounter() {
    const [count, setCount] = React.useState(0)
    const [name,setName] = useState('')
    React.useEffect(() => {
        console.log('useEffect - Updating document title')
        document.title = `You clicked ${count} times`
    }, [count])
    return (
        <div>
            <p>You clicked {count} times</p>
            <input type = 'text' value={name} onChange={e => setName(e.target.value)} />
            <button onClick={() => setCount(count + 1)}>
                Click me click {count} times
            </button>
        </div>
    )
}

export default UserEfferctCounter;