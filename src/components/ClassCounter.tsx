import React, { Component } from 'react';

interface Props {
  initialValue: number;
}

interface State {
  count: number;
}

class ClassCounter extends Component<Props, State> {

  constructor(props: Props) {
    super(props);
    this.state = {
      count: props.initialValue
    };
  }

  increment = (): void => {
    this.setState({ count: this.state.count + 1 });
  }

  decrement = (): void => {
    this.setState({ count: this.state.count - 1 });
  }

  render() {
    return (
      <div>
        <h2>Class Counter</h2>
        <p>Count: {this.state.count}</p>
        <button onClick={this.increment}>+</button>
        <button onClick={this.decrement}>-</button>
      </div>
    );
  }
}

export default ClassCounter;