import { createContext, useState } from "react";
import {baseUrl} from '../baseUrl'
// Step1 : context creation
export const AppContext=createContext();

function AppContextProvider({children}) {
    const [loading,setLoading]=useState(false);
    const [posts,setPosts]=useState([]);
    const [page,setPage]=useState(1);
    const [totalPages,setTotalPages]=useState(null);


    // data filling
    async function fetchBlogPosts(page=1) {
        setLoading(true);
        let url=`${baseUrl}?page=${page}`
        try {
            const result=await fetch(url);
            const data=await result.json();
            console.log(data);
            setPage(data.page);
            setTotalPages(data.totalPages);
            setPosts(data.posts);
        } catch (error) {
            console.log("error in fetching data");
            setPage(1);
            setTotalPages(null);
            setPosts([]);
        }
        setLoading(false);
    }

    function handlePageChange(page) {
        setPage(page);
        fetchBlogPosts(page);
    }

    const value={
        loading,
        setLoading,
        posts,
        setPosts,
        page,
        setPage,
        totalPages,
        setTotalPages,
        fetchBlogPosts,
        handlePageChange

    }

    // step 2 : provide context
    return <AppContext.Provider value={value}>
        {children}
    </AppContext.Provider>
}

export default AppContextProvider;