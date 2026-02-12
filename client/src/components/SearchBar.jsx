import { Search } from 'lucide-react'
import React from 'react'

const SearchBar = () => {
  return(
  <div className='bg-gray-900 rounded-lg shadow-lg p-4 border border-gray-800
  flex flex-col md:flex-row md:items-center md:justify-between gap-4'>

    {/* search input00 */}
    <div className='relative flex-1'>
        <Search size={18} className='absolute left-3 top-1/2 transform -translate-y-1/2
        text-gray-400 pointer-events-none' />
        <input type='text' placeholder='Search by name,email phone or status,,'
 className='w-full pl-10 pr-10 py-2.5 bg-gray-800 border border-gray-700
 text-white placeholder-gray-500 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 
 outline-none'/>    
</div>
    
    
    </div>) 
 
}

export default SearchBar