import { createContext, useEffect, useState } from "react";

export const PostContext = createContext();
const Posts_per_page = 6;

export const PostProvider = ({ children}) =>{
    const [posts, setPosts] = useState([]);
    const [currentPage, setCurrentPage] = useState(1);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        setTimeout(() => {
        fetch( "https://jsonplaceholder.typicode.com/posts")
        .then(res=> res.json())
        .then(data=> {
            setPosts(data);
            setLoading(false);
        });
    },5000);
    }, []);

    const removePost = (id) =>{
        setPosts(prev => prev.filter(post => post.id !== id));
    };

    const totalPages = Math.ceil(posts.length / Posts_per_page)
    const indexOfLast = currentPage * Posts_per_page;
    const indexOfFirst = indexOfLast - Posts_per_page;
    const currentPosts = posts.slice(indexOfFirst, indexOfLast)

    return(
        <PostContext.Provider value ={{posts,
            currentPosts,
            currentPage,
            setCurrentPage,
            totalPages,
            removePost,
            loading}}
            >
                {children}
            </PostContext.Provider>
    );
};