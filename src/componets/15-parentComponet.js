import React, {Component} from "react";
import ChildComponent from "./15-childComponent";

class ParentComponent extends Component{
    constructor(props){
        super(props)
        this.state = {
            parentName : "Parent"
        }
        this.greetParent = this.greetParent.bind(this)
    }

    greetParent(childName){
        alert(`Hello ${this.state.parentName}, ${childName} is greeting you!`)
    }
    render(){
        return(
            <div>
                <ChildComponent greetHandler = {this.greetParent}/>
            </div>
        )
    }
}

export default ParentComponent;