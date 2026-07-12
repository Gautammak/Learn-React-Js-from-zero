import React from "react";

const Hello = ()  => {
    // return (
    //     <div>
    //         <h1>Hello Gautam</h1>
    //     </div>
    // )

    return React.createElement(
        'div',
        {id:'hello',className:"dummyClass"}, 
        React.createElement('h1',null,'Hello Gautam'))
}

export default Hello;


//Class -> className
//for -> htmlFor
//camelCase property naming convention
// onclick. -> onClick
// tabindex -> tabIndex