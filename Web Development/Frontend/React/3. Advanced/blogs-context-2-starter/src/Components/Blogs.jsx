import React, { useContext } from "react";
import Spinner from "./Spinner";
import { AppContext } from "../Context/AppContext";
import BlogDetails from "./BlogDetails";

const Blogs = () => {
    // Consume
    const {posts,loading}=useContext(AppContext);
    return (
        <div className="max-w-[620px] w-11/12 py-3 flex flex-col gap-y-7 my-[100px]">
            {
                loading?(<Spinner/>):
                (
                    posts.length===0?
                    ( <div><p>No posts found</p></div>):
                    (posts.map((post)=>(
                    
                        <BlogDetails post={post} key={post.id}/>



                    )))
                )
            }
        </div>
    );
};

export default Blogs;
