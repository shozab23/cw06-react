import React, { Component } from 'react';
import { DropdownButton, MenuItem } from 'react-bootstrap';
import List from './List';

// Lets the user search by name and filter by type (Fruit, Vegetable, All)
class FilteredList extends Component {
    constructor(props) {
        super(props);
        this.state = {
            search: '',
            type: 'All'
        };
    }

    // save what the user types
    onSearch = event => {
        this.setState({ search: event.target.value.trim().toLowerCase() });
    };

    // save the dropdown choice
    onFilter = eventKey => {
        this.setState({ type: eventKey });
    };

    // item has to match the search AND the type (All shows every type)
    filterItem = item => {
        const matchesSearch = item.name.toLowerCase().includes(this.state.search);
        const matchesType = this.state.type === 'All' || item.type === this.state.type;
        return matchesSearch && matchesType;
    };

    render() {
        const filteredItems = this.props.items.filter(this.filterItem);
        const label = this.state.type === 'Vegetable' ? 'Vegetables' : this.state.type;

        return (
            <section className="card filter-card">
                <h2>Produce Finder</h2>

                <div className="filter-controls">
                    <label htmlFor="search-input" className="filter-label">Search</label>
                    <input
                        id="search-input"
                        type="text"
                        className="search-input"
                        placeholder="Search produce..."
                        onChange={this.onSearch}
                    />

                    <DropdownButton id="type-dropdown" title={'Type: ' + label} onSelect={this.onFilter}>
                        <MenuItem eventKey="All">All</MenuItem>
                        <MenuItem eventKey="Fruit">Fruit</MenuItem>
                        <MenuItem eventKey="Vegetable">Vegetables</MenuItem>
                    </DropdownButton>
                </div>

                <p className="result-count">
                    Showing {filteredItems.length} of {this.props.items.length} items
                </p>

                <List items={filteredItems} />
            </section>
        );
    }
}

export default FilteredList;
