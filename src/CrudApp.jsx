import { useEffect, useState } from "react";
import "./CrudApp.css";

function CrudApp() {
  const [result, setResult] = useState([]);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [website, setWebsite] = useState("");
  const [editData, setEditData] = useState(null);

  useEffect(() => {
    fetch(`https://jsonplaceholder.typicode.com/users`)
      .then((data) => data.json())
      .then((response) => setResult(response))
      .catch((err) => console.log(err));
  }, []);

  function handleUser() {
    const userName = name.trim();
    const userPhone = phone.trim();
    const userWebsite = website.trim();

    if (userName && userPhone && userWebsite) {
      if (editData) {
        fetch(`https://jsonplaceholder.typicode.com/users/${editData.id}`, {
          method: "PUT",
          headers: { "Content-Type": "application/json;charset=UTF-8" },
          body: JSON.stringify({
            name: userName,
            phone: userPhone,
            website: userWebsite,
          }),
        })
          .then((response) => response.json())
          .then((updatedUser) =>
            setResult(
              result.map((user) =>
                user.id === updatedUser.id ? updatedUser : user
              )
            )
          );
      } else {
        fetch(`https://jsonplaceholder.typicode.com/users`, {
          method: "POST",
          headers: { "Content-Type": "application/json;charset=UTF-8" },
          body: JSON.stringify({
            name: userName,
            phone: userPhone,
            website: userWebsite,
          }),
        })
          .then((response) => response.json())
          .then((newUser) => setResult([...result, newUser]));
          alert('User Added Succesfully')
      }
    }

    setName("");
    setPhone("");
    setWebsite("");
    
  }

  function editUser(user) {
    setName(user.name);
    setPhone(user.phone);
    setWebsite(user.website);
    setEditData(user);
  }

  function deleteUser(id) {
    fetch(`https://jsonplaceholder.typicode.com/users/${id}`, {
      method: "DELETE",
    }).then(() => setResult(result.filter((user) => user.id !== id)));
  }

  return (
    <div className="crud-wrapper">
      <h1 className="crud-title">User Management</h1>

      <div className="form-card">
        <h2>{editData ? "Edit User" : "Add New User"}</h2>

        <input
          type="text"
          placeholder="Enter name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <input
          type="tel"
          placeholder="Enter phone number"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
        />
        <input
          type="url"
          placeholder="Enter website"
          value={website}
          onChange={(e) => setWebsite(e.target.value)}
        />

        <button onClick={handleUser}>
          {editData ? "Update User" : "Add User"}
        </button>
      </div>

      <div className="table-section">
        <table>
          <thead>
            <tr>
              <th>#</th>
              <th>Name</th>
              <th>Phone</th>
              <th>Website</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {result.map((user, index) => (
              <tr key={user.id}>
                <td>{index + 1}</td>
                <td>{user.name}</td>
                <td>{user.phone}</td>
                <td>{user.website}</td>
                <td>
                  <button className="edit" onClick={() => editUser(user)}>
                    Edit
                  </button>
                  <button className="delete" onClick={() => deleteUser(user.id)}>
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default CrudApp;
