import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchGithubUsers } from "../features/github/githubAPI";

export default function GithubUsers() {
  const dispatch = useDispatch();
  const { data } = useSelector((s) => s.github);

  useEffect(() => {
    dispatch(fetchGithubUsers());
  }, []);

  return (
    <div className="card">
      <h3>GitHub Users</h3>
      {data.slice(0, 5).map((u) => (
        <p key={u.id}>{u.login}</p>
      ))}
    </div>
  );
}