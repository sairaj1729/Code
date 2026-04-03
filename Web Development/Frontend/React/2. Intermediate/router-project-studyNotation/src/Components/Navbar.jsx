import React from 'react'
import { Link } from 'react-router-dom/dist'
import logo from '../assets/Logo.svg'
import toast from 'react-hot-toast';
const Navbar = (props) => {
  let isLoggedIn=props.isLoggedIn;
  let setLoggedIn=props.setLoggedIn;
  return (
    <div className='flex justify-between items-center w-11/12 max-w-[1160px] py-4 mx-auto '>
      <Link to="/"><img src={logo} alt="logo" width={160} height={32} loading='lazy' /></Link>
      <nav >
        <ul  className='text-white flex gap-x-3 '>
            <li>
                <Link to="/">Home</Link>
            </li>
            <li>
                <Link to="/">About</Link>
            </li>
            <li>
                <Link to="/">Contact</Link>
            </li>
        </ul>
      </nav>

      {/*buttons
      login--signup--logout--dashboard */}
    <div className='flex items-center gap-x-4 text-white '>
      { !isLoggedIn &&
        <Link to="/login">
          <button className='bg-richblack-800 text-white py-[8px] px-[12px] rounded border border-richblack-700'>
          Login
          </button>
        </Link>
      }
      { !isLoggedIn &&
        <Link to="/signup">
          <button className='bg-richblack-800 text-white py-[8px] px-[12px] rounded border border-richblack-700'>
            Sign Up
            </button>
        </Link>
      }
      { isLoggedIn &&
        <Link to="/" onClick={()=>{
          setLoggedIn(false);
          toast.success("Logged Out");
        }}>
          <button className='bg-richblack-800 text-white py-[8px] px-[12px] rounded border border-richblack-700'>Log Out</button>
        </Link>
      }
      { isLoggedIn &&
        <Link to="/dashboard">
          <button className='bg-richblack-800 text-white py-[8px] px-[12px] rounded border border-richblack-700'>Dashboard</button>
        </Link>
      }

    </div>

    </div>
  )
}

export default Navbar
