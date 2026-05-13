import React from 'react'

function HeaderItem({name,Icon}){

    return(
        <div
            className='group cursor-pointer flex items-center gap-2'
        >

            <Icon size={20} color="white" />

            <h2 className='text-white group-hover:underline underline-offset-8'>
                {name}
            </h2>

        </div>
    )
}

export default HeaderItem