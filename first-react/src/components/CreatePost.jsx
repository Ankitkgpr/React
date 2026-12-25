
import { useContext, useRef } from "react";
import { PostList } from "../store/post-list-store";

const CreatePost = () => {
  const { addPost } = useContext(PostList);

  const userIdElement = useRef();
  const postTitleElement = useRef();
  const postBodyElement = useRef();
  const reactionsElement = useRef();
  const tagsElement = useRef();

  const handleSubmit = (event) => {
    event.preventDefault();

    const userId = userIdElement.current.value.trim();
    const postTitle = postTitleElement.current.value.trim();
    const postBody = postBodyElement.current.value.trim();

    const reactions = {
      likes: Number(reactionsElement.current.value) || 0,
      dislikes: 0,
    };

    const tags = tagsElement.current.value
      .split(/[,\s]+/)
      .map((tag) => tag.trim())
      .filter(Boolean);

    if (!userId || !postTitle || !postBody) {
      return;
    }

    addPost(userId, postTitle, postBody, reactions, tags);

    userIdElement.current.value = "";
    postTitleElement.current.value = "";
    postBodyElement.current.value = "";
    reactionsElement.current.value = "";
    tagsElement.current.value = "";
  };

  return (
    <form className="create-post" onSubmit={handleSubmit}>

      <h3 className="mb-4">Register Your Work</h3>

      <div className="mb-3">
        <label htmlFor="userId" className="form-label">
          Your Name
        </label>

        <input
          type="text"
          ref={userIdElement}
          className="form-control"
          id="userId"
          placeholder="Enter your name"
          required
        />
      </div>

      <div className="mb-3">
        <label htmlFor="title" className="form-label">
          Your Profession
        </label>

        <input
          type="text"
          ref={postTitleElement}
          className="form-control"
          id="title"
          placeholder="Electrician, Plumber, Carpenter..."
          required
        />
      </div>

      <div className="mb-3">
        <label htmlFor="body" className="form-label">
          Describe Your Work
        </label>

        <textarea
          ref={postBodyElement}
          rows="4"
          className="form-control"
          id="body"
          placeholder="Describe your experience and services"
          required
        />
      </div>

      <div className="mb-3">
        <label htmlFor="reactions" className="form-label">
          Initial Likes
        </label>

        <input
          type="number"
          min="0"
          ref={reactionsElement}
          className="form-control"
          id="reactions"
          placeholder="0"
        />
      </div>

      <div className="mb-3">
        <label htmlFor="tags" className="form-label">
          Your Skills
        </label>

        <input
          type="text"
          className="form-control"
          id="tags"
          ref={tagsElement}
          placeholder="Wiring, Repair, Maintenance"
        />
      </div>

      <button type="submit" className="btn btn-primary">
        Register as Worker
      </button>

    </form>
  );
};

export default CreatePost;

