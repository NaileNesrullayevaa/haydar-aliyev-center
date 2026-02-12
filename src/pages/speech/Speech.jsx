import React from 'react'
import speech1 from '../../assets/photos/speech1.png'
import speech2 from '../../assets/photos/speech2.png'
import speech3 from '../../assets/photos/speech3.png'
import Title from '../../components/title/Title'
import { useNavigate } from 'react-router-dom'
const Speech = () => {
    const navigate = useNavigate()
    return (
        <div className='!pt-[100px] w-[100%]'>
            <Title title='Speeches of Heydar Aliyev' />
            <div className="containerss w-[85%] !m-[auto] !pt-[46px] !pb-[80px]">
                <div className="boxes !font-dm grid grid-cols-1 md:grid-cols-2 gap-x-[4px] gap-y-[84px]">
                    <div className="box"  onClick={() => navigate(`/product/${item.id}`)}>
                        <div className="img-box !mb-[33px]">
                            <img src={speech1} alt="" />
                        </div>
                        <span className='!mb-[16px] inline-block font-medium text-[16px] leading-[101%] text-[#26262699]'>28 August 1995</span>
                        <h4 className='!mb-[12px] uppercase text-[24px] leading-[29px] font-normal text-[#262626]'>Speech at 3rd summit of heads of turkish-language states</h4>
                        <p className='font-dm text-[#696868] font-light text-[18px] leading-[124%]'>First of all, I express my gratitude to the President of the Republic of Kyrgyzstan, Mr. Askar Akayev, and the Government of Kyrgyzstan for their hospitality and organization of our summit at a high level.</p>
                    </div>
                    <div className="box" onClick={() => navigate(`/product/${item.id}`)}>
                        <div className="img-box !mb-[33px]">
                            <img src={speech2} alt="" />
                        </div>
                        <span className='!mb-[16px] inline-block font-medium text-[16px] leading-[101%] text-[#26262699]'>29 September 1994</span>
                        <h4 className='!mb-[12px] uppercase text-[24px] leading-[29px] font-normal text-[#262626]'>Speech at the 49th session of the UN General Assembly</h4>
                        <p className='font-dm text-[#696868] font-light text-[18px] leading-[124%]'>First of all, let me congratulate Mr. Amar Essi on being elected as chairman of the 49th session of the UN General Assembly and wish him every success in his activity. I also want to express my gratitude to Mr. Samuel Insanelli, the chairman of the previous session, for the work he has done.</p>
                    </div>
                    <div className="box" onClick={() => navigate(`/product/${item.id}`)}>
                        <div className="img-box !mb-[33px]">
                            <img src={speech3} alt="" />
                        </div>
                        <span className='!mb-[16px] inline-block font-medium text-[16px] leading-[101%] text-[#26262699]'>10 October 1993</span>
                        <h4 className='!mb-[12px] uppercase text-[24px] leading-[29px] font-normal text-[#262626]'>Speech at the inauguration ceremony</h4>
                        <p className='font-dm text-[#696868] font-light text-[18px] leading-[124%]'>First of all, let me congratulate Mr. Amar Essi on being elected as chairman of the 49th session of the UN General Assembly and wish him every success in his activity. I also want to express my gratitude to Mr. Samuel Insanelli, the chairman of the previous session, for the work he has done.</p>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Speech