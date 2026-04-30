import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchUsers } from "../features/users/usersAPI";

export default function UsersList() {
  const dispatch = useDispatch();
  const { data, loading } = useSelector((s) => s.users);

  useEffect(() => {
    dispatch(fetchUsers(3));
  }, []);

  if (loading) return <p>Loading Users...</p>;

  return (
    <div className="card">
      <h3>Users</h3>
      {data.map((u) => (
        <p key={u.id}>{u.name}</p>
      ))}
    </div>
  );
}