import { useState } from 'react'
import './App.css'
import { useContext } from 'react';
import { PostContext } from './context/PostContext';
import PostCard from './components/PostCard';
import Pagination from './components/Pagination';

function App() {
 const{
  currentPosts,
  currentPage,
  setCurrentPage,
  totalPages,
  removePost,
  loading,
 } = useContext(PostContext);

 if (loading){
  return <h2 className='loading'>Loading...</h2>
 }
  return (
    
    <div className='container'>
      <h1>Posts</h1>

      <div className='grid'>
        {currentPosts.map(post =>(
          <PostCard key ={post.id} post ={post} onRemove = {removePost}/>
        ))}
      </div>

      <Pagination
      totalPages={totalPages}
      currentPage={currentPage}
      setCurrentPage={setCurrentPage}
      />
   </div>
  );  
}   


export default App
