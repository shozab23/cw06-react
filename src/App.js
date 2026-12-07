import React, { Component } from 'react';
import HelloWorld from './HelloWorld';
import Counter from './Counter';
import FilteredList from './FilteredList';
import './App.css';

// produce data for the filtered list
const produce = [
    { name: 'Apple', type: 'Fruit' },
    { name: 'Pineapple', type: 'Fruit' },
    { name: 'Banana', type: 'Fruit' },
    { name: 'Pear', type: 'Fruit' },
    { name: 'Strawberry', type: 'Fruit' },
    { name: 'Orange', type: 'Fruit' },
    { name: 'Lettuce', type: 'Vegetable' },
    { name: 'Cucumber', type: 'Vegetable' },
    { name: 'Eggplant', type: 'Vegetable' },
    { name: 'Squash', type: 'Vegetable' },
    { name: 'Bell pepper', type: 'Vegetable' },
    { name: 'Onion', type: 'Vegetable' }
];

// main app that puts all the components together
class App extends Component {
    render() {
        return (
            <div className="App">
                <p className="app-subtitle">CW-06 React</p>
                <main className="app-grid">
                    <HelloWorld />
                    <Counter />
                    <FilteredList items={produce} />
                </main>
            </div>
        );
    }
}

export default App;
