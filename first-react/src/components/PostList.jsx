
import { useContext, useEffect, useState } from "react";
import Post from "./Post";
import { PostList as PostListData } from "../store/post-list-store";
import WelcomeMessage from "./WelcomeMessage";
import LoadingSpinner from "./LoadingSpinner";

const PostList = () => {
  const {
    postList,
    addInitialPosts,
    searchText,
  } = useContext(PostListData);

  const [fetching, setFetching] = useState(true);
  const [fetchError, setFetchError] = useState("");

  useEffect(() => {
    const controller = new AbortController();

    fetch("https://dummyjson.com/posts", {
      signal: controller.signal,
    })
      .then((res) => {
        if (!res.ok) {
          throw new Error("Unable to load posts");
        }

        return res.json();
      })
      .then((data) => {
        addInitialPosts(data.posts);
        setFetching(false);
      })
      .catch((err) => {
        if (err.name !== "AbortError") {
          console.error("Fetch error:", err);
          setFetchError("Could not load sample posts.");
          setFetching(false);
        }
      });

    return () => controller.abort();
  }, [addInitialPosts]);

  // Search workers
  const filteredPosts = postList.filter((post) => {
    const search = searchText.trim().toLowerCase();

    if (!search) {
      return true;
    }

    const name = String(post.userId || "").toLowerCase();
    const title = String(post.title || "").toLowerCase();
    const body = String(post.body || "").toLowerCase();

    const tags = (post.tags || [])
      .map((tag) => String(tag).toLowerCase());

    return (
      name.includes(search) ||
      title.includes(search) ||
      body.includes(search) ||
      tags.some((tag) => tag.includes(search))
    );
  });

  return (
    <div className="container mt-4">

      <h3 className="mb-3">
        Find Your Perfect Worker
      </h3>

      {searchText.trim() !== "" && !fetching && (
        <p className="text-muted">
          {filteredPosts.length} result(s) found for "{searchText}"
        </p>
      )}

      {fetching && <LoadingSpinner />}

      {!fetching && fetchError && (
        <div className="alert alert-warning">
          {fetchError}
        </div>
      )}

      {!fetching && postList.length === 0 && (
        <WelcomeMessage />
      )}

      {!fetching && postList.length > 0 && filteredPosts.length === 0 && (
        <div className="alert alert-warning">
          No workers found. Try another name or skill.
        </div>
      )}

      {!fetching &&
        filteredPosts.map((post) => (
          <Post key={post.id} post={post} />
        ))}

    </div>
  );
};

export default PostList;
