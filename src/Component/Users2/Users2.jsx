import React, { use } from 'react';
import User from '../Users/User';

const Users2 = ({usersPromise}) => {
    const users = use(usersPromise);
    const UserStyle = {
        display: 'grid',
    gridTemplateColumns: 'repeat(3, 1fr)',
    gap: '10px'
    }
    return (
        <div>
            <h1>This is user2</h1>
            <div style={UserStyle}>
                {
                    users.map(user=><User key={user.id} user={user}></User>)
                }
            </div>
        </div>
    );
};

export default Users2;