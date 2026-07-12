import React, { Component } from 'react'
import User from './37-user';
import { UserConsumer } from './39-context';

export class CompF extends Component {
  render() {
    return (
      <UserConsumer>
        {
          (username) => {
            return <div>Hello {username}</div>
          }
        }
      </UserConsumer>
    )
  }
}

export default CompF