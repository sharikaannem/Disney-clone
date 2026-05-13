import React, { useState } from 'react'
import logo from './../assets/images/logo.jpg'
import HeaderItem from './HeaderItem'
import {
  HiHome,
  HiMagnifyingGlass,
  HiStar,
  HiPlayCircle,
  HiTv
} from "react-icons/hi2";

import { HiPlus, HiDotsVertical } from "react-icons/hi";

function Header() {
  const [toggle,setToggle]=useState(false)
  const menu = [
    {
      name:'HOME',
      icon:HiHome
    },
    {
      name:'SEARCH',
      icon:HiMagnifyingGlass
    },
    {
      name:'WATCHLIST',
      icon:HiPlus
    },
    {
      name:'ORIGINALS',
      icon:HiStar
    },
    {
      name:'MOVIES',
      icon:HiPlayCircle
    },
    {
      name:'SERIES',
      icon:HiTv
    }
  ]

  return (
<div className='flex items-center justify-between p-5'>
     <div className='flex gap-8 items-center'>
      <img
        src={logo}
        alt="Disney Logo"
        className='w-[80px] md:w-[115px] object-cover'
      />
    <div className='desktop-menu'>

  {menu.map((item,index)=>(
    <HeaderItem
       key={index}
       name={item.name}
       Icon={item.icon}
    />
  ))}

</div>

<div className='mobile-menu'>

  {menu.slice(0,3).map((item,index)=>(
    <HeaderItem
       key={index}
       name={''}
       Icon={item.icon}
    />
  ))}

  <div onClick={()=>setToggle(!toggle)}>
      <HeaderItem
          name={''}
          Icon={HiDotsVertical}
      />
  </div>
{
  toggle ?

  <div
    style={{
      position:"absolute",
      background:"black",
      padding:"15px",
      right:"20px",
      top:"70px",
      borderRadius:"8px"
    }}
  >

    {menu.slice(3).map((item,index)=>(

      <div key={index} style={{marginBottom:"15px"}}>

        <HeaderItem
          name={item.name}
          Icon={item.icon}
        />

      </div>

    ))}

  </div>

  : null
}

</div>
    </div>
    <img src="https://i.pinimg.com/1200x/7b/12/d2/7b12d287221c0adf5b4efcdf326c178f.jpg"
    className='w-[40px] rounded-full'/>
</div>
  )
}

export default Header