import UsersList from "./components/UsersList";
import PostsList from "./components/PostsList";
import GithubUsers from "./components/GithubUsers";
import Dashboard from "./components/Dashboard";

export default function App() {
  return (
    <div className="container">
      <h1>Redux Dashboard</h1>
      <Dashboard />
      <UsersList />
      <PostsList />
      <GithubUsers />
    </div>
  );
}