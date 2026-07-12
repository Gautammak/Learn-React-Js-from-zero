import React, {Component}  from 'react';

class FRinput extends Component{
    constructor(props){
        super(props)
        this.state = {
            name : ''
        }
    }

    changeHandler = (event) => {
        this.setState({
            name : event.target.value
        })
    }
    render(){
        return (
            <div>
                <input type = "text" value = {this.state.name} onChange = {this.changeHandler}/>
                <h2>{this.state.name}</h2>
            </div>
        )
    }
}
export default FRinput;
