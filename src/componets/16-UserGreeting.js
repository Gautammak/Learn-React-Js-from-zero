import React from 'react';

class UserGreeting extends React.Component {
    constructor(props) {
        super(props);
        this.state = {
            isLoggedIn: true
        }
    }

    render() {

       return this.state.isLoggedIn && <div>Welcome Gautam </div>

        // return this.state.isLoggedIn ? (
        //     <div>Welcome Gautam </div>
        // ) : (
        //     <div> Welcome Guest</div>
        // )
        // if(this.state.isLoggedIn) { 
        //     return  <div>Welcome Gautam </div>
            
        // } else {
        //     return <div> Welcome Guest</div>  
        // }

        // let message;
        //  if(this.state.isLoggedIn) {
        //     message = <div>Welcome Gautam </div>
        // } else {
        //     message = <div> Welcome Guest</div>  
        // }
        // return <div>{message}</div>
}

}
export default UserGreeting;