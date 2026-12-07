import React, { Component } from 'react';

// Takes the items prop and shows each name in a list
class List extends Component {
    render() {
        const items = this.props.items;

        // show a message if nothing matches
        if (items.length === 0) {
            return (
                <p className="empty-message" role="status">
                    No items match your search.
                </p>
            );
        }

        return (
            <ul className="produce-list">
                {items.map(item => (
                    <li key={item.name} className={'produce-item ' + item.type.toLowerCase()}>
                        {item.name}
                    </li>
                ))}
            </ul>
        );
    }
}

export default List;
