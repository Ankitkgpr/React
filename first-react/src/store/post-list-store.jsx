
import {
  createContext,
  useReducer,
  useCallback,
  useState,
} from "react";

export const PostList = createContext({
  postList: [],
  addPost: () => {},
  addInitialPosts: () => {},
  deletePost: () => {},
  searchText: "",
  setSearchText: () => {},
});

const postListReducer = (currPostList, action) => {
  switch (action.type) {
    case "ADD_POST":
      return [action.payload, ...currPostList];

    case "ADD_INITIAL_POSTS":
      return [
        ...currPostList,
        ...action.payload.posts.filter(
          (initialPost) =>
            !currPostList.some(
              (post) => post.id === initialPost.id
            )
        ),
      ];

    case "DELETE_POST":
      return currPostList.filter(
        (post) => post.id !== action.payload.postId
      );

    default:
      return currPostList;
  }
};

const PostListProvider = ({ children }) => {
  const [postList, dispatchPostList] = useReducer(
    postListReducer,
    []
  );

  const [searchText, setSearchText] = useState("");

  // Add a new worker post
  const addPost = useCallback(
    (userId, postTitle, postBody, reactions, tags) => {
      const newPost = {
        id: `local-${Date.now()}-${Math.random()}`,
        userId,
        title: postTitle,
        body: postBody,
        reactions,
        tags,
      };

      dispatchPostList({
        type: "ADD_POST",
        payload: newPost,
      });
    },
    []
  );

  // Add initial posts from API
  const addInitialPosts = useCallback((posts) => {
    dispatchPostList({
      type: "ADD_INITIAL_POSTS",
      payload: { posts },
    });
  }, []);

  // Delete a post
  const deletePost = useCallback((postId) => {
    dispatchPostList({
      type: "DELETE_POST",
      payload: { postId },
    });
  }, []);

  return (
    <PostList.Provider
      value={{
        postList,
        addPost,
        addInitialPosts,
        deletePost,
        searchText,
        setSearchText,
      }}
    >
      {children}
    </PostList.Provider>
  );
};

export default PostListProvider;
