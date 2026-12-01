import React, { useState } from 'react';
import { useLoaderData } from 'react-router';

const Update = () => {
    const initialUser = useLoaderData();
    const [user, setUser] = useState(initialUser)
    console.log(initialUser)

    const handleUpdate = e => {
         e.preventDefault();
        const name = e.target.name.value;
        const email = e.target.email.value;
        const updataUser = {name,email}
        console.log(updataUser)

        fetch(`http://localhost:3000/users/${user._id}`, {
            method: 'PUT',
            headers: {
                'content-type': 'application/json'
            },
            body: JSON.stringify(updataUser)
        })
        .then(res => res.json())
        .then(data => {
            if(data.modifiedCount){
                console.log('update data ',data)
                alert('update successfully');
                 const newUser = [...user, updataUser];
                 setUser(newUser)
            }
        })
    }
    return (
        <div>
            <form onSubmit={handleUpdate}>
                <input name='name' type="text" defaultValue={user.name} />
                    <br />
                    <input type="email" name="email" id="" defaultValue={user.email} />
                    <br />
                    <input type="submit" value="Update User" />
            </form>
        </div>
    );
};

export default Update;