import React from 'react';
import { Link } from 'react-router';

const Header = () => {
    return (
        <div>
            <h1>This is header</h1>
            <div className='links'>
                <Link to="/">Home</Link>
                <Link to="/mobiles">Mobile</Link>
                <Link to="/laptops">Laptop</Link>
                <Link to="/home"></Link>
            </div>
        </div>
    );
};

export default Header;