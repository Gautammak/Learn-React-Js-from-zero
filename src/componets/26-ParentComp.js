import React,{Component} from "react";
import RegCompo from "./26-RegCompo";
import PureComp from "./26-PureComp";
import MemoComp from "./27-MemoCompo"

class ParentComp extends Component{

     constructor(props){
        super(props)
        this.state = {
            name : 'Gautam'
        }
        }
      
        componentDidMount(){
            setInterval(() => {
                this.setState({
                    name : 'Gautam'
                })
            },2000)
        }
    render(){
        console.log('Parent Component Rendered')
        return (
            <div>
                Parent Component
                <MemoComp name={this.state.name} />
                {/* <RegCompo name = {this.state.name}/>
                <PureComp name = {this.state.name}/> */}
            </div>
        )
    }
}
export default ParentComp;