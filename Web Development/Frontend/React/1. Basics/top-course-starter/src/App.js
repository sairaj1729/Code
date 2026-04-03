import React from "react";
import Navbar from "./Components/Navbar";
import Filter from "./Components/Filter";
import Cards from "./Components/Cards";
import Spinner from "./Components/Spinner";
import { apiUrl, filterData } from "./data.js";
import { toast } from "react-toastify";
import { useEffect, useState } from "react";

const App = () => {
  
  const [courses,setCourse] =useState(null); 
  const [loading,setLoading] =useState(true); 
  const [category,setcategory] =useState(filterData[0].title); 

  const fetchData = async () => {
    setLoading(true);
    try {
      const res = await fetch(apiUrl);
      const output = await res.json();
      console.log(output)
      
      setCourse(output.data);
      
    } catch (err) {
      toast.error("Something Went Wrong");
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchData();
  }, []);

  return (
    <div className="min-h-screen flex-col flex bg-bgDark2">
      <div>
        <Navbar />
      </div>
      <div className="bg-bgDark2">
        <Filter filterData={filterData} category={category} setcategory={setcategory}/>
      </div>
        <div className="w-11/12 max-w-[1200px] min-h-[50vh] mx-auto flex flex-wrap justify-center items-center">

        {loading ? (
                <Spinner />  // Show spinner while loading
            ) : (
                <Cards courses={courses} category={category}/>  // Show cards after data is loaded
            )}
        
        </div>
  
    </div>
  );
};

export default App;
