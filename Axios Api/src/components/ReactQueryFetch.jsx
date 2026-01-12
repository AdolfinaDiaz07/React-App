import React from "react";
import axios from "axios";
import { useQuery } from "@tanstack/react-query";

const fetchPosts = async () => {
  const response = await axios.get("http://localhost:3002/post");
  return response.data;
};

const ReactQueryFetch = () => {
  const { data, isLoading, isError } = useQuery({
    queryKey: ["post"],
    queryFn: () => fetchPosts(), // ✅ fixed here
  });

  if (isLoading) {
    return <p>Please wait while loading...</p>;
  }

  if (isError) {
    return <p>Error in fetching data</p>;
  }

  return (
    <div className="container">
      <h3>React Query Fetch</h3>
      <ul>
        {data.map((post) => (
          <li key={post.id}>{post.title}</li>
        ))}
      </ul>
    </div>
  );
};

export default ReactQueryFetch;
