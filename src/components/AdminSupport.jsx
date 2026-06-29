import { MessageCircle } from 'lucide-react'
import React from 'react'

function AdminSupport() {
  return (
    <div>
       <a 
       href="https://wa.me/2347063685379" 
         className='fixed bottom-24 right-6 z-200 bg-green-500 text-white p-4 rounded-full shawdow-2x1 hover:scale-110 transition-transform'
       > 
        <MessageCircle size={28} />
        <span className='absolute -top-2 -left-2 bg-red-500 text-{10px} px-2 py-1 rounded-full animate-bounce'>
            help?
        </span>
       </a>
    </div>
  )
}

export default AdminSupport
