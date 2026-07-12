import React, {Component} from "react";
import withCounter from "./34-35-withCounter";

class ClickCounter extends Component {
    // constructor(props){
    //     super(props)

    //     this.state = {
    //         count: 0
    //     }
    // }

    //  incrementCount = () =>{
    //     this.setState(prevState => {
    //         return { count:prevState.count + 1}
    //     })
    //  }

    // render(){
    //     const { count}  = this.state
    //     return <button onClick={this.incrementCount}>{this.props.name} Click {count} Times</button>
    // }

     render(){
        const { count , incrementCount}  = this.props
        return <button onClick={incrementCount}> {this.props.name} Click {count} Times</button>
    }
}

// export default ClickCounter;

export default withCounter(ClickCounter,10)