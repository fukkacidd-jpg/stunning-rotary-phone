import React, { useEffect, useState } from "react";
import { getPosts } from "../utils/localStorage";
import Post from "./Post";
import Skeleton from "./Skeleton/Skeleton";

const RightHandSide = () => {
  const [posts, setPosts] = useState([]);
  const [isShow, setIsShow] = useState(false);

  useEffect(() => {
    const loadPosts = () => {
      const allPosts = getPosts();
      setPosts(allPosts);
    };

    loadPosts();
    
    const interval = setInterval(loadPosts, 1000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    setTimeout(() => {
      setIsShow(true);
    }, 1000);
  }, []);

  return (
    <div className="right mt-4">
      {isShow ? (
        <>
          {posts.map((post) => (
            <Post
              key={post.id}
              caption={post.caption}
              company={post.company}
              video={post.image}
              profileImage={post.profileImage}
              topic={post.topic}
              timestamp={post.timestamp}
              username={post.username}
              userId={post.userId}
              songName={post.songName}
              id={post.id}
            />
          ))}
        </>
      ) : (
        <Skeleton />
      )}
    </div>
  );
};

export default RightHandSide;
