import { useEffect, useState } from "react";

function LocalUserList() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    fetch("/data/users.json")
      .then((res) => res.json())
      .then((data) => setUsers(data));
  }, []);

  return (
    <div>
      <h2>Local Users</h2>

      {users.map((u) => (
        <div key={u.id}>
          <p>{u.name} | {u.email} | {u.phone}</p>
        </div>
      ))}
    </div>
  );
}

export default LocalUserList;