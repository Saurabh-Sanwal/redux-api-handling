import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchPosts } from "../features/posts/postsAPI";

export default function PostsList() {
  const dispatch = useDispatch();
  const { data } = useSelector((s) => s.posts);

  useEffect(() => {
    dispatch(fetchPosts(6));
  }, []);

  return (
    <div className="card">
      <h3>Posts</h3>
      {data.map((p) => (
        <p key={p.id}>{p.title}</p>
      ))}
    </div>
  );
}