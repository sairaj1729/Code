import React from 'react'
import { NavLink } from 'react-router-dom';

const BlogDetails = (props) => {
    const post = props.post;
    return (
        <div >
            <NavLink to={`/blogs/${post.id}`}>

                <p className="font-bold text-lg">{post.title}</p>
            </NavLink>
            <p className="text-sm ">by <span className="italic">{post.author}</span>
                on{" "}
                <NavLink to={`/categories/${post.category.replaceAll(" ", "-")}`}>

                    <span className="underline bold">{post.category}</span>
                </NavLink>
            </p>
            <p className="text-sm mt-[4px]">Posted on {post.date}</p>
            <p className="text-md mt-[10px]">{post.content}</p>
            <div className="flex flex-wrap gap-x-3">
                {
                    post.tags.map((tag, index) => {
                        return <NavLink key={index} to={`tags/${tag.replaceAll(" ","-")}`}>
                            <span className="text-blue-500 underline font-bold text mt-[5px]"
                                key={index}>{`#${tag}`}</span>
                        </NavLink>
                    })
                }
            </div>
        </div>
    )
}

export default BlogDetails
