import React from 'react';


// function Greet(){
//     return <h1>Hello Gautam</h1>
// }

// const Greet = props => {
// return (
//     <div>
//         <h1>Hello {props.name} a.k.a {props.heroName}</h1>
//         {props.children}
//     </div>

// ) 


// }

const Greet = ({name, heroName}) => {
return (
    <div>
        <h1>Hello {name} a.k.a {heroName}</h1>
    </div>

) 


}

export default Greet;