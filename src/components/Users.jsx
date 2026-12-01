import React, { use, useState } from 'react';
import { Link } from 'react-router';

const Users = ({userPromise}) => {
    const initialUsers = use(userPromise);
    const [users, setUsers] = useState(initialUsers)
    console.log(initialUsers)
    const handleAddUser = e => {
        e.preventDefault();
        const name = e.target.name.value;
        const email = e.target.email.value;
        const user = {name,email}
        console.log(user)

        fetch('http://localhost:3000/users',{
            method: "POST",
            headers:{
                'content-type': 'application/json'
            },
            body: JSON.stringify(user)
        }
        )
        .then(res => res.json())
        .then(data => {
            console.log('post method on server',data)

            if(data.insertedId){
                user._id = data.insertedId;
                const newUsers = [...users, user];
                setUsers(newUsers);
                alert('user added successfully');
                e.target.reset();
            }
        })
    }

    const handleDelete = (id) => {
        console.log('user delete',id)

       fetch(`http://localhost:3000/users/${id}`, {
    method: 'DELETE'
         }).then(res => res.json())
             .then(data => {
            if(data.deletedCount){
                const remainingUsers = users.filter(user => user._id !== id);
                setUsers(remainingUsers)
                console.log(data)
                alert('user deleted successfully')
            }
      })
    }
    return (
        <div>
            <div>
                <h1>Users{users.length}</h1>
                <form onSubmit={handleAddUser}>
                    <input name='name' type="text" />
                    <br />
                    <input type="email" name="email" id="" />
                    <br />
                    <input type="submit" value="AddUser" />
                </form>
            </div>
            <div>
                {
                    users.map(user => <p 
                    key={user._id}>
                        {user.name}: 
                    {user.email}
                    <Link to={`/users/${user._id}`}>Details</Link>
                    <Link to={`/update/${user._id}`}>Edit</Link>
                    <button onClick={() => handleDelete(user._id)} className='btn'>x</button>
                    </p>)
                }
            </div>
           
        </div>
    );
};

export default Users;