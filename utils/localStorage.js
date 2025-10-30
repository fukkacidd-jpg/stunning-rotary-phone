export const STORAGE_KEYS = {
  POSTS: 'tiktok_posts',
  USERS: 'tiktok_users',
};

export const getPosts = () => {
  if (typeof window === 'undefined') return [];
  const posts = localStorage.getItem(STORAGE_KEYS.POSTS);
  return posts ? JSON.parse(posts) : [];
};

export const savePosts = (posts) => {
  if (typeof window === 'undefined') return;
  localStorage.setItem(STORAGE_KEYS.POSTS, JSON.stringify(posts));
};

export const addPost = (post) => {
  const posts = getPosts();
  const newPost = {
    ...post,
    id: `post_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
    timestamp: Date.now(),
    likes: [],
    comments: [],
  };
  posts.unshift(newPost);
  savePosts(posts);
  return newPost;
};

export const getPostById = (id) => {
  const posts = getPosts();
  return posts.find(post => post.id === id);
};

export const updatePost = (id, updates) => {
  const posts = getPosts();
  const index = posts.findIndex(post => post.id === id);
  if (index !== -1) {
    posts[index] = { ...posts[index], ...updates };
    savePosts(posts);
    return posts[index];
  }
  return null;
};

export const addComment = (postId, comment) => {
  const posts = getPosts();
  const postIndex = posts.findIndex(post => post.id === postId);
  
  if (postIndex !== -1) {
    const newComment = {
      ...comment,
      id: `comment_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      timestamp: Date.now(),
    };
    
    if (!posts[postIndex].comments) {
      posts[postIndex].comments = [];
    }
    
    posts[postIndex].comments.unshift(newComment);
    savePosts(posts);
    return newComment;
  }
  return null;
};

export const toggleLike = (postId, userId, username) => {
  const posts = getPosts();
  const postIndex = posts.findIndex(post => post.id === postId);
  
  if (postIndex !== -1) {
    if (!posts[postIndex].likes) {
      posts[postIndex].likes = [];
    }
    
    const likeIndex = posts[postIndex].likes.findIndex(like => like.id === userId);
    
    if (likeIndex !== -1) {
      posts[postIndex].likes.splice(likeIndex, 1);
    } else {
      posts[postIndex].likes.push({
        id: userId,
        username: username,
      });
    }
    
    savePosts(posts);
    return posts[postIndex];
  }
  return null;
};

export const getUserPosts = (userId) => {
  const posts = getPosts();
  return posts.filter(post => post.userId === userId);
};

export const initializeMockData = () => {
  const posts = getPosts();
  if (posts.length === 0) {
    const mockPosts = [
      {
        id: 'demo_1',
        userId: 'demo_user_1',
        username: 'Sarah Johnson',
        profileImage: 'https://i.pravatar.cc/150?img=1',
        company: 'sarahjohnson@example.com',
        caption: 'Check out this amazing sunset! 🌅',
        topic: '#Nature',
        songName: 'original sound - Sarah Johnson',
        image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400',
        timestamp: Date.now() - 3600000,
        likes: [],
        comments: [],
      },
      {
        id: 'demo_2',
        userId: 'demo_user_2',
        username: 'Mike Chen',
        profileImage: 'https://i.pravatar.cc/150?img=2',
        company: 'mikechen@example.com',
        caption: 'Dancing in the rain! 💃',
        topic: '#Dance',
        songName: 'Rainy Day Vibes - Mike Chen',
        image: 'https://images.unsplash.com/photo-1533628635777-112b2239b1c7?w=400',
        timestamp: Date.now() - 7200000,
        likes: [],
        comments: [],
      },
    ];
    savePosts(mockPosts);
  }
};
