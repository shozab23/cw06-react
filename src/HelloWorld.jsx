import React, { Component } from 'react';

// Simple component that shows Hello World
class HelloWorld extends Component {
    render() {
        return (
            <section className="card hello-card">
                <h1 className="hello-title">Hello World!</h1>
            </section>
        );
    }
}

export default HelloWorld;
