import React from 'react'
import { Navigate, Route, Routes} from 'react-router-dom'
import NavBar from './components/NavBar'
import Login from './components/Login' 
 import Header from './components/Header'
import Register from './components/Register'
import { AuthProvider, useAuth } from './lib/context'


 const PrivateRoute = ({children}) =>{
   const { user, loading} = useAuth();

   if (loading) {
    return;
   }
  if (!user) {
    return <Navigate to= '/login' replace />
  }
   return children
 }
function App() {
  return (
    <>
       {/* <NavBar /> */}
    <AuthProvider>
     <Routes>
        <Route path='/' element={<NavBar />} /> 
        <Route path='/login' element={<Login />} />  
       <Route path='/register' element={<Register />} />  
       </Routes>
    </AuthProvider>
    </>
    
  )
}

export default App








// import React from 'react'
// import Login from './components/Login'
// import { Route, Routes, useNavigate, } from 'react-router-dom';
// import Register from './components/Register';

// function App() {
//   // const navigate = useNavigate();
//   return (
//     <>
//     <div>
//     <div className='bg-emerald-600 p-4 flex justify-between items-center'>
//       <h1 className='text-white font-bold'>GBOLLY</h1>
//       <div className='flex gap-10'>
//        <p className='text-white cursor-pointer font-bold'>Home</p>
//         <p className='text-white cursor-pointer font-bold'>Contact</p>
//         <p className='text-white cursor-pointer font-bold'>About</p>
//       </div>
//       <p className='bg-emerald-600 border border-white
//        text-white p-1 px-2 cursor-pointer rounded-sm hover:bg-white
//        hover:text-emerald-600 transition-all ease-in-out'>Create account</p>

//     </div>
//        </div>
//     <Routes>
//     <Route path='/' element={<Login />}/> 
//     <Route path='/register' element={<Register/>}/> 
//    </Routes> 
 
         
        
