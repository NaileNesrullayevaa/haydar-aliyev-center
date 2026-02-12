import React from 'react'
import { Link } from 'react-router-dom'
import { IoIosArrowForward } from "react-icons/io";
const Title = ({title}) => {
    return (
        <div className='w-[85%] !m-[auto]'>
            <h2 className='font-semibold text-[24px] leading-[137%] text-[#161616] uppercase text-center !pt-[46px] !pb-[46px] !font-inter'>{title}</h2>
            <div className="nav-links flex items-center font-normal text-[12px] leading-[20px] ">
                <Link className='!font-inter !mr-[4px] text-[#475467]' to=''>Haydar Aliyev</Link> <IoIosArrowForward style={{color:'#475467',marginRight:'12px'}} />

                <Link className='!font-inter' to=''>speeches</Link>
            </div>
            <hr className='border-[#D2C49F] !mt-[7px]' />
        </div>
    )
}

export default Title