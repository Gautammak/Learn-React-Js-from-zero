import React, { Component } from 'react'
import CompF from './CompF'
import UserContext from './context';

export class CompE extends Component {

    static contextType = UserContext
  render() {
    return (
      <div>
        gdfgdfg {this.context}
        <CompF/>
        </div>
    )
  }
}

export default CompE