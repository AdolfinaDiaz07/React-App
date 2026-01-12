import React, { useEffect, useState } from "react";
import axios from "axios";

const RegularFetch = () => {
  const [posts, setPosts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isError, setIsError] = useState(false);

  const fetchPost = async () => {
    try {
      const response = await axios.get("http://localhost:3002/post");
      setPosts(response.data);
    } catch (error) {
      setIsError(true);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchPost();
  }, []);

  if (isLoading) {
    return <p>Please wait while loading...</p>;
  }

  if (isError) {
    return <p>Error in fetching data</p>;
  }

  return (
    <div className="container">
      <h3>RegularFetch</h3>
      <ul className="posts">
        {posts.map((post) => (
          <li key={post.id} className="posts">{post.title}</li>
        ))}
      </ul>
    </div>
  );
};

export default RegularFetch;
