import React, { Component } from 'react';

// Counter that goes up by 1 every time you click the button
class Counter extends Component {
    constructor(props) {
        super(props);
        this.state = { count: 0 };
    }

    // add 1 to count using setState
    increment = () => {
        this.setState(prev => ({ count: prev.count + 1 }));
    };

    render() {
        return (
            <section className="card counter-card">
                <h2>Counter</h2>
                <p className="count-display" aria-live="polite">
                    Count: {this.state.count}
                </p>
                <button type="button" className="btn-primary-custom" onClick={this.increment}>
                    Increment
                </button>
            </section>
        );
    }
}

export default Counter;
