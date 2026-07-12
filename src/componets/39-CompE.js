import React, { Component } from 'react'
import CompF from './39-CompF'
import UserContext from './39-context';

export class CompE extends Component {

    static contextType = UserContext
  render() {
    return (
      <div>
        hello {this.context}
        <CompF/>
        </div>
    )
  }
}

export default CompE