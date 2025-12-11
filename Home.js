
import { useContext } from "react";
import { UserContext } from "../context/UserContext";
function Home() {
  const { user } = useContext(UserContext);
  return (
    <div>
      <h1>Home Page</h1>
      <h3>Welcome, {user} 👋</h3>
    </div>
  );
}

export default Home;

