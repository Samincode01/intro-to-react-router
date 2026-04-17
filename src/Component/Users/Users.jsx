import React from 'react';
import { useLoaderData } from 'react-router';

const Users = () => {
    const users = useLoaderData()
    return (
        <div>
            <h1>This is users section</h1>
        </div>
    );
};

export default Users;