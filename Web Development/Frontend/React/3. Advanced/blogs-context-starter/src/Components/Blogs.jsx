import React, { useContext } from "react";
import Spinner from "./Spinner";
import { AppContext } from "../Context/AppContext";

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
                    
                        <div key={post.id}>
                            <p className="font-bold text-lg">{post.title}</p>
                            <p className="text-sm ">by <span className="italic">{post.author}</span> on <span className="underline bold">{post.category}</span></p>
                            <p className="text-sm mt-[4px]">Posted on {post.date}</p>
                            <p className="text-md mt-[10px]">{post.content}</p>
                            <div className="flex flex-wrap gap-x-3">
                                {
                                    post.tags.map((tag,index)=>{
                                        return <span className="text-blue-500 underline font-bold text mt-[5px]"
                                        key={index}>{`#${tag}`}</span>
                                    })
                                }
                            </div>
                        </div>



                    )))
                )
            }
        </div>
    );
};

export default Blogs;
