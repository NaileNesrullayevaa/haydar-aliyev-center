import React, { useEffect, useState } from 'react'
import logo from '../../assets/svgs/logo.svg'
import { Link, useLocation } from 'react-router-dom'
import call from '../../assets/svgs/call.svg'
import { HiOutlineMenuAlt2 } from "react-icons/hi";
import { IoCloseOutline } from "react-icons/io5";
import './header.scss'
const Header = () => {
    const [menu, setmenu] = useState(false)
    const [link, setLink] = useState([])
    const [rotate, setRotate] = useState(false)
    const [subMenu,setSubMenu]=useState(false)
    console.log(link)

    const location = useLocation();
    useEffect(() => {
        if (location.state?.scrollTo === "video") {
            document.getElementById("video")?.scrollIntoView({ behavior: "smooth" });
        }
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
            <>
                <header className="z-[99999] relative hidden lg:flex header !w-full !fixed bg-[#0000000A] justify-between h-[100px] items-center leading-[26px] !px-[20px]   xl:!px-[40px]">
                    <div className="left-box flex items-center gap-[clamp(16px,2vw,38px)]">
                        <div className="logo w-[75px] h-[75px]">
                            <Link to='/'  onClick={() => { setLink('home'), setmenu(false) }}><img className='w-full h-full' src={logo} alt="" /></Link>
                        </div>
                        <ul className='flex m-0 list-none text-[#161616] !font-light text-[clamp(14px,1.5vw,18px)] gap-[clamp(15px,4vw,30px)] !font-poppins'>
                            <li><Link onClick={() => setLink('about')} className={`${link == 'about' ? 'before' : ''}`} to='about'>About</Link></li>
                            <li className='relative group'><Link to='' onClick={() => setLink(['aliyev'])} className={`relative group ${link.includes('aliyev') ? 'before' : 'normal'}`}>Haydar Aliyev</Link>
                                <ul className='opacity-0 transition duration-[600ms] group-hover:opacity-100 absolute top-[100%] z-[9999] bg-[#F4F4F4] w-[120%] !px-[18px] !py-5 !mt-[4px]' style={{ borderTop: '100px soid #F4F4F4', borderBottom: '100px soid #F4F4F4' }} >
                                    <li className=''><Link to='/#biography' state={{ scrollTo: "biography" }} onClick={() => setLink(['biography', 'aliyev'])} className={`!mb-[10px]  ${link.includes('biography') ? 'before' : 'normal'}`}>Biography</Link></li>
                                    <li className=''><Link onClick={() => setLink(['speeches', 'aliyev'])} className={`!mb-[10px]  ${link.includes('speeches') ? 'before' : 'normal'}`} to='/speech'>Speehes</Link></li>
                                    <li className=''><Link onClick={() => setLink(['photo', 'aliyev'])} className={`!mb-[10px]   ${link.includes('photo') ? 'before' : 'normal'}`} to='/new'>Photo</Link></li>
                                </ul>
                            </li>
                            <li><Link to='/old' onClick={() => setLink('events')} className={`${link == 'events' ? 'before' : ''}`}>Events</Link></li>
                            <li><Link to='/#news' state={{ scrollTo: "news" }} onClick={() => setLink('news')} className={`${link == 'news' ? 'before' : ''}`}>News</Link></li>
                            <li><Link to='/#museum' state={{ scrollTo: "museum" }} onClick={() => setLink('museum')} className={`${link == 'museum' ? 'before' : ''}`}>Museum</Link></li>
                            <li><Link to='' onClick={() => setLink('ticket')} className={`${link == 'ticket' ? 'before' : ''}`}>E-Ticket</Link></li>
                            <li><Link to='/foto' onClick={() => setLink('foto')} className={`${link == 'foto' ? 'before' : ''}`}>Foto</Link></li>
                            <li><Link to='/#video' state={{ scrollTo: "video" }} onClick={() => setLink('videos')} className={`${link == 'videos' ? 'before' : ''}`}>Videos</Link></li>
                        </ul>
                    </div>
                    <div className="right-box flex items-center gap-[clamp(8px,1vw,24px)] text-[#161616]  font-normal">
                        <a href="tel:+994707121160" className='flex items-center'><img className='!mr-1' src={call} alt="" /><span className='text-[clamp(14px,1vw,16px)] !font-raleway'>(+1) 840 841 25 69</span></a>
                        <button className='bg-[#E4C066] !px-[clamp(15px,2vw,45px)] !py-[clamp(6px,1vw,14px)] uppercase cursor-pointer'>
                            <Link to='' className='text-[14px] !font-raleway' href="">Contact Us</Link>
                        </button>
                    </div>
                </header>
                <div className="bg-[#0000000A] header-mini lg:hidden fixed w-full z-[99] h-[100px] flex items-center justify-between !px-[20px] sm:!px-[40px]  lg:!px-[40px]">
                    <div className="logo w-[75px] h-[75px]">
                        <Link to='/' onClick={() => { setLink('home'), setmenu(false) }}><img className='w-full h-full' src={logo} alt="" /></Link>
                    </div>
                    <div className="icon" onClick={() => {
                        setmenu(true)
                        setRotate(true)
                    }}>
                        <HiOutlineMenuAlt2 style={{ fontSize: '50px', color: '#1161616' }} />
                    </div>
                </div>
            </>

            <div className={`mobile  fixed w-full z-[999] bg-[#fff] h-[100vh] !px-[20px] sm:!px-[40px]  lg:!px-[40px] ${menu == true ? 'open' : ''}`}>
                <div className="top-box flex items-center justify-between !mb-10">
                    <Link to='' onClick={() => { setmenu(false) }} className="logo w-[75px] h-[75px]">
                        <img className='w-full h-full' src={logo} alt="" />
                    </Link>
                    <div className={`icon ${rotate == true ? 'ico' : ''} `} onClick={() => {
                        setRotate(false)
                        setmenu(false)
                        
                    }}>
                        <IoCloseOutline style={{ fontSize: '50px', color: '#1161616' }} />
                    </div>

                </div>
                <ul className='overflow-hidden flex flex-col p-0 m-0 list-none text-[#161616] !font-light text-[18px] gap-[clamp(15px,4vw,24px)] !font-poppins'>
                    <li><Link onClick={() => { setLink('about'), setmenu(false),setSubMenu(false) }} className={`${link.includes('about') ? 'before' : 'normal'}`} to='/about'>About</Link></li>
                    <li className='relative' ><Link to='' onClick={() => { setLink(['aliyev']), setmenu(false),setSubMenu(!subMenu) }} className={` ${link.includes('aliyev') ? 'before' : 'normal'}, ${subMenu == true ? 'main' : ''}`}>Haydar Aliyev</Link>
                        <ul className={`${subMenu == true ? 'active' : ''} hidden transition duration-[600ms] sticky top-[100%] z-[9999]  w-[100%] !px-[12px] !py-4 !mt-[4px] font-normal text-[#161616]`} style={{ borderTop: '100px soid #F4F4F4', borderBottom: '100px soid #F4F4F4' }} >
                            <li className='!mb-2'><Link to='/#biography' state={{ scrollTo: "biography" }} onClick={() => { setLink(['biography', 'aliyev']), setmenu(false) }} className={`${link.includes('biography') ? 'before' : 'normal'}`}>Biography</Link></li>
                            <li className='!mb-2'><Link to='/speech' onClick={() => { setLink(['speeches', 'aliyev']), setmenu(false) }} className={`${link.includes('speeches') ? 'before' : 'normal'}`} >Speehes</Link></li>
                            <li className='!mb-2'><Link to='/new' onClick={() => { setLink(['photo', 'aliyev']), setmenu(false) }} className={`${link.includes('photo') ? 'before' : 'normal'}`} >Photo</Link></li>
                        </ul>
                    </li>
                    <li><Link to='/old' onClick={() => { setLink('events'), setmenu(false) ,setSubMenu(false)}} className={`${link == 'events' ? 'before' : 'normal'}`}>Events</Link></li>
                    <li><Link to='/#news' state={{ scrollTo: "news" }} onClick={() => { setLink('news'), setmenu(false) ,setSubMenu(false)}} className={`${link == 'news' ? 'before' : 'normal'}`}>News</Link></li>
                    <li><Link to='/#museum' state={{ scrollTo: "museum" }} onClick={() => { setLink('museum'), setmenu(false),setSubMenu(false) }} className={`${link == 'museum' ? 'before' : 'normal'}`}>Museum</Link></li>
                    <li><Link onClick={() => { setLink('ticket'), setmenu(false),setSubMenu(false) }} className={`${link == 'ticket' ? 'before' : 'normal'}`} to=''>E-Ticket</Link></li>
                    <li><Link to='/foto' onClick={() => { setLink('foto'), setmenu(false),setSubMenu(false) }} className={`${link == 'foto' ? 'before' : 'normal'}`}>Foto</Link></li>
                    <li><Link to='/#video' state={{ scrollTo: "video" }} onClick={() => { setLink('videos'), setmenu(false),setSubMenu(false) }} className={`${link == 'videos' ? 'before' : 'normal'}`} >Videos</Link></li>
                </ul>
                <div className="!mt-5 right-box flex items-center gap-[clamp(8px,1vw,24px)] text-[#161616]  font-normal flex items-center justify-center">
                    <a href="tel:+994707121160" className='flex items-center'><img className='!mr-1' src={call} alt="" /><span className='text-[16px] !font-raleway'>(+1) 840 841 25 69</span></a>
                    <button className='bg-[#E4C066] !px-[clamp(15px,2vw,45px)] !py-[clamp(6px,1vw,14px)] uppercase cursor-pointer'>
                        <Link to='' className='text-[14px] !font-raleway'>Contact Us</Link>
                    </button>
                </div>
            </div>
        </>
    )
}
export default Header