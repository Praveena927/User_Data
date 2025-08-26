import React, { useState, useEffect } from "react";
import "./style.css";

const User_card = () => {
  const [user, setUser] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [editedUser, setEditedUser] = useState({});
  const [error, setError] = useState(null);
  const [isloading, setIsloading] = useState(true);
  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users" ,{method:"GET"})
      .then((res) => res.json())
      .then((data) => setUser(data))
      .catch((error) => setError(error.message)).finally(()=>{setIsloading(false)})
  }, []);

  const handledelete = (id) => {
    const confirm = window.confirm("Are you sure to delete this user?");
    if (confirm) {
      const newUser = user.filter((item) => item.id !== id);
      setUser(newUser);
    }
  };

  const handleEdit = (item) => {
    setEditingId(item.id);
    setEditedUser(item);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setEditedUser({ ...editedUser, [name]: value });
  };

  const handleSave = () => {
    if (
      !editedUser.name ||
      !editedUser.username ||
      !editedUser.email ||
      !editedUser.phone
    ) {
      alert("Please fill in all the fields before saving.");
      return;
    }

    const updatedUsers = user.map((item) =>
      item.id === editedUser.id ? editedUser : item
    );
    setUser(updatedUsers);
    setEditingId(null);
    setEditedUser({});
  };
  if (isloading) {
    return <h1>Loading...</h1>;
  } else {
    return (
      <div>
         <center><h1>User Management</h1></center>
        <div className="card-list">
          {user.map((item) => (
            <div key={item.id} className="card">
              {editingId === item.id ? (
                <>
                  <input
                    type="text"
                    name="name"
                    value={editedUser.name}
                    onChange={handleInputChange}
                  />
                  <input
                    type="text"
                    name="username"
                    value={editedUser.username}
                    onChange={handleInputChange}
                  />
                  <input
                    type="text"
                    name="email"
                    value={editedUser.email}
                    onChange={handleInputChange}
                  />
                  <input
                    type="text"
                    name="phone"
                    value={editedUser.phone}
                    onChange={handleInputChange}
                  />
                  <div className="btn-group">
                    <button className="btn btn-primary" onClick={handleSave}>
                      Save
                    </button>
                    <button
                      className="btn-danger"
                      onClick={() => setEditingId(null)}
                    >
                      Cancel
                    </button>
                  </div>
                </>
              ) : (
                <>
                  <h5 className="card-title">{item.name}</h5>
                  <h6 className="card-subtitle">username:{item.username}</h6>
                  <p className="card-text">Email:{item.email}</p>
                  <p className="card-text">Ph-No:{item.phone}</p>
                  <div className="btn-group">
                    <button
                      className="btn btn-primary"
                      onClick={() => handleEdit(item)}
                    >
                      Edit
                    </button>
                    <button
                      className="btn-danger"
                      onClick={() => handledelete(item.id)}
                    >
                      Delete
                    </button>
                  </div>
                </>
              )}
            </div>
          ))}
        </div>
        {error && <h1 style={{ color: "red" }}>{error}</h1>}
      </div>
    );
  }
};

export default User_card;
