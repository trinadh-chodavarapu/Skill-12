import { useEffect, useState } from "react";

function UserList() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((res) => res.json())
      .then((data) => setUsers(data));
  }, []);

  return (
    <div>
      <h2>Users API</h2>

      {users.map((u) => (
        <div key={u.id}>
          <p>{u.name} | {u.email} | {u.phone}</p>
        </div>
      ))}
    </div>
  );
}

export default UserList;