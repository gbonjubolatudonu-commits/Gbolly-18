import React, { useState } from 'react'
import{Menu, X} from 'lucide-react'
import { NavLink, useNavigate } from 'react-router-dom'
import Header from './Header'
import supabase from '../lib/supabase'
import { useAuth } from '../lib/context'
import frame from '../assets/frame.png'
import travel from '../assets/travel.jpg'
import AdminSupport from './AdminSupport'
// import from 'react'
// import Login from './Login'

 const getUserInitial = (user) => {
    const name = user?.user_metadata?.full_name || user?.email || '';
   const segments = name.split(/[@.\s]+/).filter(Boolean);
   if (segments.length === 0) return '';
   if (segments.length === 1) return segments[0].slice(0,2).toUpperCase();
   return `${segments[0][0]}${segments[1][0]}`.toUpperCase();
  }

function NavBar() {
      const navigate = useNavigate();
      const [isOpen, setIsOpen] = useState(false);
      const [isLoggingOut, setIsLoggingOut] = useState(false);
      const { user } = useAuth();
    
    
        const handleLogout = async () => {
          setIsLoggingOut(true);
         try {
           await supabase.auth.signOut();
           navigate('/login');
          } catch(error){
            console.warn('Error signing out', error);
          } finally{
            setIsLoggingOut(false)
          }
      };
  return (
    <div style={{backgroundImage: `url(${travel})`}}>
        
    <div className='flex justify-between items-center  p-4 z-70  top-0 '>
     <h1 className='font-bold m-3 text-white'>SYNTHIFY</h1>
        <div className='hidden md:block'>
          <div className='ml-7 items-stretch justify-between'>

            <ul className='flex text-white items-center gap-10'>
                <NavLink to='/Home' className={({ isActive }) =>
                `hover:text-black transition duration-200 ease-in ${isActive ? 'text-black font-bold text-xl' : ""}`
              }>Home</NavLink>
                <NavLink to='/Home/Features' className={({isActive}) =>
                  `hover:text-black transition duration-200 ease-in hover:font-semibold ${isActive ? 'text-black font-semibold' : ""}`
                }> Features</NavLink>

                <NavLink to='/Home/Pricing' className={({isActive}) =>
                  `hover:text-black transition duration-200 ease-in hover:font-semibold ${isActive ? 'text-black font-semibold' : ""}`
                }>Pricing</NavLink>
                
                <NavLink to='/Home/Blog' className={({isActive}) =>
                  `hover:text-black transition duration-200 ease-in hover:font-semibold ${isActive ? 'text-black font-semibold' : ""}`
                }>Blog</NavLink>

            </ul>
            {/* <ul className='flex gap-5 mt-3 justify-center  items-center font-semibold'>
          <p className='cursor-pointer text-white'>Home</p>
          <p className='cursor-pointer text-white'>Features</p>
          <p className='cursor-pointer text-white'>Pricing</p>
          <p className='cursor-pointer text-white'>Blog</p>
            </ul>  */}
          </div>
        </div>


         {user ? (
            <div className='hidden items-center gap-3 md:flex'>
              <div className='flex h-11 w-11 items-center justify-center rounded-full bg-blue-600
              text-sm font-semibold text-white shadow-lg shadow-blue-500/20'>
                {getUserInitial(user)}
              </div>


             <button 
             onClick={handleLogout}
             disabled={isLoggingOut}
             className='rounded-full border border-slate-300 bg-white px-4 py-2 text-sm font-semibold 
             text-blue-600 transition hover:bg-blue-500 disabled:cursor-not-allowed 
             disabled:opacity-60'
             >
              {isLoggingOut ?  'Signing out...' : 'Logout'}
             </button>
            </div>

          ) : (
              <div className='hidden items-center gap-3 md:flex'>
              <button
                onClick={() => navigate('/login')}
                className='rounded-full border border-slate-300 bg-white px-4
                 py-2 text-sm font-semibold
                 text-blue-500 transition hover:bg-emerald-50'
              >
                Login
              </button>
              <button
                onClick={() => navigate('/register')}
                className='rounded-full bg-blue-700 px-4 py-2 text-sm font-semibold text-white 
                shadow-lg shadow-emerald-500/20 transition hover:bg-blue-500'
              >
                Create account
              </button>
            </div>
          )}

        
         {/* <p className='border rounded-sm mr-2 px-4 bg-white text-blue-500 cursor-pointer p-2 mt-3 hover:bg-blue-400 hover:text-white mb-2 hidden md:block' onClick={() => navigate('/login')}>Login</p> */}
           <button className='md:hidden block text-white  cursor-pointer focus:outline-none ' onClick={() => setIsOpen(!isOpen) }>
            {isOpen ? <Menu /> : <Menu />}
           </button>
      

       
    </div> 
     {isOpen &&(
          <div className='absolute right-0 w-2/5 bg-blue-400 shadow-md md:hidden '>
            <p className='text-white p-1 hover:bg-blue-600 transition-all ease-in-out border-b border-white '>Home</p>
            <p className='text-white p-1 hover:bg-blue-600 transition-all ease-in-out border-b border-white '>Features</p>
            <p className='text-white p-1 hover:bg-blue-600 transition-all ease-in-out border-b border-white '>Pricing</p>
            <p className='text-white p-1 hover:bg-blue-600 transition-all ease-in-out border-b border-white '>Blog</p>
            
          </div>
        )}
    <Header /> 
    <AdminSupport />
      </div>
  )
}

export default NavBar
