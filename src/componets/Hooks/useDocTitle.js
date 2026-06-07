import React from 'react'

function useDocTitle(count) {
    const changeTitle = () => {
        document.title = `Count - ${count}`
    }

    React.useEffect(() => {
        changeTitle()
    }, [count])
  return (
    <div>useDocTitle</div>
  )
}

export default useDocTitle