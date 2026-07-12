import React, {Component} from "react";

class EventBind extends Component{

    constructor(props){
        super(props)

        this.state = {
            message : "Hello"
        }
        //   3
        //  this.clickHandler = this.clickHandler.bind(this)
    }

    // clickHandler(){
    //     this.setState({
    //         message : "Good Bye"
    //     })
    //     console.log(this)
    // }

    //4. 
     clickHandler = () => {
        this.setState({
            message : "Good Bye"
        })
        console.log(this)
    }
    render(){
        return(
            <div>
                <div>{this.state.message}</div>
                {/* 2 */}
                {/* <button onClick={this.clickHandler.bind(this)}>Click</button> */}
                {/* 3 */}
                    <button onClick={this.clickHandler}>Click</button>
                {/* 2 */}
                {/* <button onClick={() => this.clickHandler()}>Click</button> */}
            </div>
        )
    }

}

export default EventBind;