import { useEffect, useState } from "react";
import axios from "axios";

function UserList() {
  const [listOfUser, setListOfUser] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchUsers() {
      try {
        const res = await axios.get(
          "https://jsonplaceholder.typicode.com/users"
        );

        setListOfUser(res.data);
        setLoading(false);
      } catch (error) {
        console.error(error);
        setLoading(false);
      }
    }

    fetchUsers();
  }, []);

  return (
    <div className="user-container">
      <h2>User List</h2>

      {loading && <p>Loading...</p>}

      <div className="users">
        {listOfUser.map((user) => (
          <div className="user-card" key={user.id}>
            <h3>{user.name}</h3>

            <p>Email: {user.email}</p>

            <p>City: {user.address.city}</p>

            <p>Company: {user.company.name}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default UserList;
