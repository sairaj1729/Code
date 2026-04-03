import React from 'react'
import Header from '../Components/Header'
import { useLocation, useNavigate } from 'react-router-dom'
import Blogs from '../Components/Blogs';
import Pagination from '../Components/Pagination';


const CategoryPage = () => {
  const location = useLocation();
  const navigation = useNavigate();
  const category = location.pathname.split('/').at(-1);
  return (
      <div>
          <Header />
          <div className='max-w-[620px] w-11/12 py-3 flex flex-col gap-y-7 my-[100px]'>
              <div>
                  <button onClick={() => navigation(-1)}>Back</button>
              </div>
              <h2>
                  Blogs On <span>{category}</span>
              </h2>
          </div>
          <Blogs />
          <Pagination />
      </div>
  )
}

export default CategoryPage
