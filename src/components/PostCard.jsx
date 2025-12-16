import React from 'react'
import { FaTimes } from 'react-icons/fa';

const PostCard = ({post , onRemove}) => {
  return (
    <div className='card'>
        <FaTimes className="close" onClick={()=> onRemove (post.id) }/>
            <img src={"https://picsum.photos/seed/post-${post.id}/300/150"}
            alt="post" className='post-image' />
        <h2>{post.title}</h2>
        <p>{post.body}</p>
    </div>
  );
};

export default PostCard