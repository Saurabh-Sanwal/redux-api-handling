import { useSelector } from "react-redux";

export default function Dashboard() {
  const users = useSelector((s) => s.users.data);
  const posts = useSelector((s) => s.posts.data);

  return (
    <div className="card">
      <h3>Dashboard</h3>
      <p>Total Users: {users.length}</p>
      <p>Total Posts: {posts.length}</p>
    </div>
  );
}