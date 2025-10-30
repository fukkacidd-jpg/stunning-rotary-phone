import React, { useEffect, useState } from "react";
import { useRouter } from "next/router";
import { getPosts } from "../../utils/localStorage";
import VideoDetail from "./VideoDetail";

const DetailFeed = () => {
  const router = useRouter();
  const { videoId } = router.query;
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    const allPosts = getPosts();
    setPosts(allPosts);
  }, []);

  return (
    <div>
      {posts.map((post) => (
        <VideoDetail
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
          videoId={videoId}
        />
      ))}
    </div>
  );
};

export default DetailFeed;
