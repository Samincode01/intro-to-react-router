import React from 'react';
import { Link } from 'react-router';

const User = ({user}) => {
    const {name , email, phone,id} = user;
    const UserStyle = {
        border: '2px solid green',
        borderRadius: '20px',
        padding: '10px',
        margin: '10px',
    }
    return (
        <div style={UserStyle}>
            <h1>{name}</h1>
            <p>Email: {email}</p>
            <p>Phone: {phone} </p>
            <Link to={`/users/${id}`}>Show Details</Link>
        </div>
    );
};

export default User;