import React, { useEffect } from 'react'
import logo from '../../assets/svgs/logos.svg'
import call from '../../assets/svgs/call.svg'
import { Link, useLocation } from 'react-router-dom'
import { Input } from 'antd'
import right from '../../assets/svgs/right.svg'
import backIMG from '../../assets/photos/back.png'
import './footer.scss'


const Footer = () => {
    const location = useLocation();
    useEffect(() => {

        if (location.state?.scrollTo === "news") {
            document.getElementById("news")?.scrollIntoView({ behavior: "smooth" });
        }
        if (location.state?.scrollTo === "biography") {
            document.getElementById("biography")?.scrollIntoView({ behavior: "smooth" });
        }
        if (location.state?.scrollTo === "museum") {
            document.getElementById("museum")?.scrollIntoView({ behavior: "smooth" });
        }
    }, [location]);
    return (
        <>
            <footer className="footer bg-[#F4F4F4]">
                <div className="top-box flex flex-col md:flex-row  justify-between items-stretch md:items-center !pl-[clamp(20px,6vw,120px)] !pr-[clamp(20px,4vw,40px)] !pt-[60px] gap-[0px] lg:gap-[20px]">
                    <div className="left !mb-[40px]">
                        <Link to='/'><img src={logo} alt="" /></Link>
                        <div className="right-box flex items-center gap-[clamp(8px,1vw,24px)] text-[#161616]  font-normal">
                            <a href="tel:+18408412569" className='flex items-center'><img className='!mr-1' src={call} alt="" /><span className='text-[clamp(14px,1vw,16px)]'>(+1) 840 841 25 69</span></a>
                        </div>
                    </div>
                    <ul className='flex flex-col md:flex-col lg:flex-row gap-[15px] sm:gap-[31px] !mb-[20px] !font-raleway font-normal'>
                        <li><Link to='/about'>About</Link></li>
                        <li><Link to='#/biography' state={{ scrollTo: "biography" }}>Haydar Aliyev</Link></li>
                        <li><Link to='/old'>Events</Link></li>
                        <li><Link to='/#museum' state={{ scrollTo: "museum" }}>Museum</Link></li>
                        <li><Link to='/#news' state={{ scrollTo: "news" }}>News</Link></li>
                        <li><Link to=''>E-Ticket</Link></li>
                    </ul>
                    <div className="mail w-[100%] md:w-[25%] !mb-[clamp(20px,4vw,80px)]">
                        <h3 className='!mb-[26px] flex  font-bold text-[25px] leading-[100%] !font-raleway'>Have something to talk about with our professionals?</h3>
                        <div className="div flex relative">
                            <Input className='!py-[17px] !px-[14px] font-normal leading-[28px] !rounded-none !border-[#DDD] !shadow-none ' type="email" placeholder="Your email here" /><div className="bg-[#E6E6E6] !p-[13px] absolute right-[4px] top-[4px]"><img src={right} alt="" /></div>
                        </div>
                    </div>
                </div>
                <div className="buttons !font-raleway !pt-[30px] flex flex-col md:flex-row gap-[25px] justify-center  lg:justify-end items-stretch  md:items-center !pl-[clamp(20px,6vw,120px)] !pr-[clamp(20px,4vw,40px)] !pb-[64px]">
                    <button className='border border-[#000] !py-[8px] !px-[19px]'><a className='text-[#161616] font-bold leading-[26px]' href="#">Whatsapp</a></button>
                    <button className='border border-[#000] !py-[8px] !px-[40px]'><a className='text-[#161616] font-bold leading-[26px]' href="#">E-mail</a></button>
                    <button className='border border-[#000] !py-[8px] !px-[32px]'><a className='text-[#161616] font-bold leading-[26px]' href="#">Twitter</a></button>
                    <button className='border border-[#000] !py-[8px] !px-[20px]'><a className='text-[#161616] font-bold leading-[26px]' href="#">Instagram</a></button>
                    <button className='border border-[#000] !py-[8px] !px-[26px]'><a className='text-[#161616] font-bold leading-[26px]' href="#">LinkedIn</a></button>
                </div>

            </footer>
            <div className="bottom-box flex justify-between !px-[clamp(20px,2vw,80px)] !py-[15px] gap-[20px]">
                <div className="left-box">
                    <p className='font-normal leading-[23px] text-[#969696] text-[14px] md:text-[16px]'><span className='border-b border-[#969696]'>HAYDAR ALIYEV CENTER</span> © 2025. All rights reserved.</p>
                </div>
                <div className="right-box flex flex-col md:flex-col lg:flex-row gap-[10px] md:gap-[20px] lg:gap-[32px]">
                    <a className='text-[#969696] font-normal leading-[23px] text-[14px] md:text-[16px]' href="#">Cookie Policy</a>
                    <a className='text-[#969696] font-normal leading-[23px]  text-[14px] md:text-[16px]' href="#">Terms of Use</a>
                    <a className='text-[#969696] font-normal leading-[23px]  text-[14px] md:text-[16px]' href="#">Privacy and Security</a>
                </div>
            </div>
        </>

    )
}

export default Footer