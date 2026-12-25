
import { useContext } from "react";
import { AiFillDelete } from "react-icons/ai";
import { PostList } from "../store/post-list-store";

const Post = ({ post }) => {
  const { deletePost } = useContext(PostList);

  return (
    <div className="card post-card mb-3" style={{ width: "30rem", maxWidth: "100%" }}>
      <div className="card-body">

        <div className="d-flex justify-content-between align-items-center">
          <span className="badge text-bg-success">
            Worker
          </span>

          <button
            type="button"
            className="btn btn-outline-danger btn-sm"
            aria-label="Delete post"
            onClick={() => deletePost(post.id)}
          >
            <AiFillDelete />
          </button>
        </div>

        <h5 className="card-title mt-3">
          {post.title}
        </h5>

        <h6 className="text-primary">
          Name: {post.userId || "Worker"}
        </h6>

        <p className="card-text">
          {post.body}
        </p>

        <div className="mb-3">
          {(post.tags || []).map((tag, index) => (
            <span
              key={`${tag}-${index}`}
              className="badge text-bg-primary me-2 mb-2"
            >
              #{tag}
            </span>
          ))}
        </div>

        <div className="alert alert-success mb-0">
          <strong>Likes:</strong>{" "}
          {post.reactions?.likes ?? 0}
          {" | "}
          <strong>Dislikes:</strong>{" "}
          {post.reactions?.dislikes ?? 0}
        </div>

      </div>
    </div>
  );
};

export default Post;

