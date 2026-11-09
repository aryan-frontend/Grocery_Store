// import Link from 'next/link'
// import React from 'react'
// import { FaAngleDown } from 'react-icons/fa6'

// export const Navbar = () => {
//   return (
//     <nav className='py-4'>
//       <div className='container flex items-center justify-between gap-5'>
//         <Link href={"/"} className='text-[16px] text-gray-800 font-[500] hover:text-primary '>Home</Link>
//         <Link href={"/products"} className='text-[16px] text-gray-800 font-[500] hover:text-primary'>Fruits & Vegetables</Link>
//         <Link href={"/products"} className='text-[16px] text-gray-800 font-[500] hover:text-primary '>Meats & Seafood</Link>
//         <Link href={"/products"} className='text-[16px] text-gray-800 font-[500] hover:text-primary '>Breaksfast & Dairy</Link>
//         <Link href={"/products"} className='text-[16px] text-gray-800 font-[500] hover:text-primary '>Breads & Bakery</Link>
//         <Link href={"/products"} className='text-[16px] text-gray-800 font-[500] hover:text-primary '>Beverages</Link>
//         <Link href={"/products"} className='text-[16px] text-gray-800 font-[500] hover:text-primary '>Frozen Foods</Link>
//         <Link href={"/products"} className='text-[16px] text-gray-800 font-[500] hover:text-primary '>Biscuits & Snacks</Link>
//         <Link href={"/products"} className='text-[16px] text-gray-800 font-[500] hover:text-primary '>Grocery & Staples</Link>

//         <div className='relative group'>
//           <span className='text-[16px] text-gray-800 font-[500] hover:text-primary flex items-center gap-1 cursor-pointer'>More
//             <FaAngleDown size={18} />
//           </span>

//           <div className='dropdown-menu flex flex-col absolute top-[100%] right-0 w-[200px] bg-white shadow-md rounded-md overflow-hidden invisible opacity-0 transition group-hover:opacity-100 group-hover:visible pt-4'>
//             <Link href={"/products"} className='text-[14px] text-gray-800 font-[500] hover:text-primary flex py-2 px-3'>Grocery & Staples</Link>

//             <Link href={"/products"} className='text-[14px] text-gray-800 font-[500] hover:text-primary flex py-2 px-3'>Beverages</Link>

//             <Link href={"/products"} className='text-[14px] text-gray-800 font-[500] hover:text-primary flex py-2 px-3'>Frozen Foods</Link>

//             <Link href={"/products"} className='text-[14px] text-gray-800 font-[500] hover:text-primary flex py-2 px-3'>Biscuits & Snacks</Link>

//             <Link href={"/products"} className='text-[14px] text-gray-800 font-[500] hover:text-primary flex py-2 px-3'>Fruits & Vegetables</Link>

//             <Link href={"/products"} className='text-[14px] text-gray-800 font-[500] hover:text-primary flex py-2 px-3'>Meats & Seafood</Link>
//           </div>
//         </div>

//       </div>
//     </nav>
//   )
// }

import Link from 'next/link'
import React from 'react'
import { FaAngleDown } from 'react-icons/fa6'

export const Navbar = () => {
  return (
    <nav className='py-4 px-2'>
      <div className='container'>

        <div className='flex items-center justify-between gap-5
          overflow-x-auto whitespace-nowrap
          scrollbar-hide
          lg:overflow-visible'>

          <Link href={"/"} className='text-[16px] text-gray-800 font-[500] hover:text-primary shrink-0'>
            Home
          </Link>

          <Link href={"/products"} className='lg:text-[16px] text-[14px] text-gray-800 font-[500] hover:text-primary shrink-0'>
            Fruits & Vegetables
          </Link>

          <Link href={"/products"} className='lg:text-[16px] text-[14px] text-gray-800 font-[500] hover:text-primary shrink-0'>
            Meats & Seafood
          </Link>

          <Link href={"/products"} className='lg:text-[16px] text-[14px] text-gray-800 font-[500] hover:text-primary shrink-0'>
            Breakfast & Dairy
          </Link>

          <Link href={"/products"} className='lg:text-[16px] text-[14px] text-gray-800 font-[500] hover:text-primary shrink-0'>
            Breads & Bakery
          </Link>

          <Link href={"/products"} className='lg:text-[16px] text-[14px] text-gray-800 font-[500] hover:text-primary shrink-0'>
            Beverages
          </Link>

          <Link href={"/products"} className='lg:text-[16px] text-[14px] text-gray-800 font-[500] hover:text-primary shrink-0'>
            Frozen Foods
          </Link>

          <Link href={"/products"} className='lg:text-[16px] text-[14px] text-gray-800 font-[500] hover:text-primary shrink-0'>
            Biscuits & Snacks
          </Link>

          <Link href={"/products"} className='lg:text-[16px] text-[14px] text-gray-800 font-[500] hover:text-primary shrink-0'>
            Grocery & Staples
          </Link>

          <div className='relative group shrink-0'>
            <span className='lg:text-[16px] text-[14px] text-gray-800 font-[500] hover:text-primary flex items-center gap-1 cursor-pointer'>
              More
              <FaAngleDown size={18} />
            </span>

            <div className='absolute top-full right-0 w-[200px] bg-white shadow-md rounded-md overflow-hidden invisible opacity-0 transition group-hover:opacity-100 group-hover:visible z-50 pt-4'>
              {[
                'Grocery & Staples',
                'Beverages',
                'Frozen Foods',
                'Biscuits & Snacks',
                'Fruits & Vegetables',
                'Meats & Seafood'
              ].map((item, index) => (
                <Link
                  key={index}
                  href={"/products"}
                  className='text-[14px] text-gray-800 font-[500] hover:text-primary flex py-2 px-3'
                >
                  {item}
                </Link>
              ))}
            </div>
          </div>

        </div>
      </div>
    </nav>
  )
}

