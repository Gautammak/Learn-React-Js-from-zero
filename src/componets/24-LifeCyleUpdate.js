import React , {Component } from "react";
import LifecycleB from "./23-LifeCycleB";

class LifecycleC extends Component {
    constructor(props){
        super(props)
        this.state = {
            name: 'Gautam'
        }
        console.log('LifecycleC constructor')
    }

    static getDerivedStateFromProps(props, state){
        console.log('LifecycleC getDerivedStateFromProps')
        return null
    }
     
    componentDidMount(){
        console.log('LifecycleC componentDidMount')
    }
    shouldComponentUpdate(){
          console.log('LifecycleC shouldComponentUpdate')
          return true
    }

     getSnapshotBeforeUpdate(prevProps, prevState){
        console.log('LifecycleC getSnapshotBeforeUpdate')
        return null
    }

    componentDidUpdate(){
        console.log('LifecycleC componentDidUpdate')
    }

    ChangeState = () => {
        this.setState({
            name: 'Codevolution'
        })
    }
    

    render(){
        console.log('LifecycleC render')
        return (
            <div>   
                <h1>LifecycleC</h1>
                <button onClick={this.ChangeState}>Change State</button>
                <LifecycleB  />
            </div>
        )
    }

   
}

export default LifecycleC;