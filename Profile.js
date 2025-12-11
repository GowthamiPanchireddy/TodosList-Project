import { useContext, useState } from "react";
import { UserContext } from "../context/UserContext";

function Profile() {
  const { user, setUser } = useContext(UserContext);
  const [name, setName] = useState("");

  return (
    <div>
      <h2>Profile Page</h2>

      <p>Current User: {user}</p>

      <input
        type="text"
        placeholder="Change Username"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <button onClick={() => setUser(name)}>Update User</button>
    </div>
  );
}

export default Profile;
