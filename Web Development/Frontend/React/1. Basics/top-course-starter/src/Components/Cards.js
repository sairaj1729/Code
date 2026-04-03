import Card from "./Card";
import React, { useState } from 'react';

const Cards = (props) => {
    const courses=props.courses;
    let category=props.category;
    const [likedCourses,setLikedCourses]=useState([]);

    

    const getCourses = () => {

        //for displaying all category
        if(category==="All"){

            const allCourses = [];
                Object.values(courses).forEach((courseCategory) => {
                    courseCategory.forEach((course) => {
                        allCourses.push(course);
                    });
                });
            
            return allCourses;
        }  
        else{
            // for specific category
            return courses[category];
        }
    };

    return (
        <div className="flex flex-wrap justify-center gap-4 mb-4">
            {
                getCourses().map((course, index) => (
                    <Card key={course.id} course={course} likedCourses={likedCourses} setLikedCourses={setLikedCourses}/>
                ))
            }
        </div>
    );
};

export default Cards;
