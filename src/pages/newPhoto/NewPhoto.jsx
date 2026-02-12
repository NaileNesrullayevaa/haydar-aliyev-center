import React from 'react'
import Title from '../../components/title/Title'
import new1 from '../../assets/photos/new1.png'
import new2 from '../../assets/photos/new2.png'
import new3 from '../../assets/photos/new3.png'
import new4 from '../../assets/photos/new4.png'
const NewPhoto = () => {
    return (
        <div className='!pt-[100px]'>
            <Title title='Pictures of Heydar Aliyev' />
            <div className="boxes !pb-[120px] w-[85%] !m-[auto] !pt-[46px] grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-x-[4px] gap-y-[46px] !font-dm">
                <div className="box">
                    <div className="img-box">
                        <img src={new1} alt="" />

                    </div>
                    <h3 className='!mt-[16px] font-normal text-[24px] text-[#010202] leading-[130%]'>1923-1969</h3>
                </div>
                <div className="box">
                    <div className="img-box">
                        <img src={new2} alt="" />

                    </div>
                    <h3 className='!mt-[16px] font-normal text-[24px] text-[#010202] leading-[130%]'>1969-1987</h3>
                </div>
                <div className="box">
                    <div className="img-box">
                        <img src={new3} alt="" />

                    </div>
                    <h3 className='!mt-[16px] font-normal text-[24px] text-[#010202] leading-[130%]'>1990-2003</h3>
                </div>
                <div className="box">
                    <div className="img-box">
                        <img src={new4} alt="" />

                    </div>
                    <h3 className='!mt-[16px] font-normal text-[24px] text-[#010202] leading-[130%]'>1990-2003</h3>
                </div>

            </div>
        </div>
    )
}

export default NewPhoto