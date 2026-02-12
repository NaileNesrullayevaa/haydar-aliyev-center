import React, { useEffect, useState } from 'react'
import './home.scss'
import instagram from '../../assets/svgs/instagram.svg'
import facebook from '../../assets/svgs/facebook.svg'
import youtube from '../../assets/svgs/youtube.svg'
import x from '../../assets/svgs/x.svg'
import sign from '../../assets/photos/sign.png'
import leader from '../../assets/photos/leader.png'
import centre from '../../assets/photos/centre.png'
import symbol from '../../assets/photos/symbol.png'
import museum1 from '../../assets/photos/museum1.png'
import museum2 from '../../assets/photos/museum2.png'
import news1 from '../../assets/photos/news1.png'
import news2 from '../../assets/photos/news2.png'
import arrow from '../../assets/svgs/arrow.svg'
import video from '../../assets/photos/video.png'
import circle from '../../assets/svgs/circle.svg'
import scroll from '../../assets/svgs/scroll.svg'
import { Link } from 'react-router-dom'
const Home = () => {
    const [scrolling, setScrolling] = useState(false)
    const scrollToTop = () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    };
    useEffect(() => {
        const onScroll = () => {
            if (window.scrollY > 200) {
                setScrolling(true)
            } else {
                setScrolling(false)
            }
        }
        window.addEventListener('scroll', onScroll)
        return () => window.removeEventListener('scroll', onScroll)
    }, [])
    return (
        <>
            <section className="hero ">
                <div className="content !pl-[20px] relative height-[100%]">
                    <div className="left h-[100%] relative">
                        <h2 className='uppercase !pt-[80px] font-light text-[clamp(30px,8vw,106px)] leading-[90%] text-[#262626] !font-jost'>haydar <br /> aliyev <br /> center</h2>
                        <p className='text-[14px] w-[100%] lg:w-[45%] absolute bottom-[clamp(20px,4vw,38px)]  leading-[30px] text-[#555] font-semibold  !font-inter'>The center is named after Heydar Aliyev (1923–2003), the first secretary of Soviet Azerbaijan from 1969 to 1982, and president of Azerbaijan Republic from October 1993 to October 2003.</p>
                    </div>
                    <div className="right absolute right-[32px] top-[20%] gap-[24px] flex flex-row !mt-[90px] !mb-[0px] md:flex-col">
                        <a href="" target='_blank'><img src={facebook} alt="" /></a>
                        <a href="" target='_blank'><img src={instagram} alt="" /></a>
                        <a href="" target='_blank'><img src={youtube} alt="" /></a>
                        <a href="" target='_blank'><img src={x} alt="" /></a>
                    </div>
                </div>

            </section>
            <section className="about !px-[clamp(20px,4vw,80px)] !py-[clamp(40px,4vw,80px)]">
                <h3 className='font-normal text-[clamp(20px,4vw,53px)] !mb-[30px] leading-[120%] text-[#232E42] !font-dm'>HAYDAR ALIYEV CENTER</h3>
                <hr className='border-[#CCCCCC]' />
                <p className='!mt-[30px] font-light text-[clamp(18px,4vw,24px)] leading-[140%] !font-dm text-[#636363]'>The process of democracy and efficient nation building, formation of civil society, conducting profound political and economic reforms in Azerbaijan, as well as the country’s rapid development and recognition throughout the world is inseparably linked with Heydar Aliyev, the national leader of Azerbaijan.</p>
                <p className='font-light text-[clamp(18px,4vw,24px)] leading-[140%] !font-dm text-[#636363]'>The modern nation building process based on the strong foundation of deeply rooted national values, unification of the nation around a commonly-shared idea of the Azerbaijanihood ideology constitutes the fundamentals of Heydar Aliyev’s policy.</p>
            </section>
            <section id='biography' className="leader !py-[clamp(40px,4vw,100px)] !px-[clamp(20px,8vw,160px)] flex flex-col-reverse md:flex-row gap-[60px] md:items-center">
                <div className="left  md:w-2/3">
                    <h6 className='text-[16px] font-normal text-[#838383] leading-[26px] !font-raleway'>Ümumilli lider</h6>
                    <h2 className='!mt-[0px] md:!mt-[12px] uppercase text-[clamp(20px,4vw,51px)] font-normal leading-[69px] !font-jost'>Heydar Alirza oghlu Aliyev</h2>
                    <p className='!mt-[12px] text-[#61656E] font-normal text-[clamp(18px,4vw,22px)] !font-jost'>Heydar Aliyev was born on May 10, 1923, in the city of Nakhchivan, Azerbaijan. Upon completion of the Nakhchivan Pedagogical College in 1939, Heydar Aliyev was enrolled in the Architecture Department at the Azerbaijan Industrial Institute (nowadays the State Oil Academy), however, World War Two hampered those studies.</p>
                    <img src={sign} alt="" />
                </div>
                <div className="right w-full md:w-1/3 h-[clamp(400px,94vw,700px)] aspect-[2/3]">
                    <img className='w-full h-full' src={leader} alt="" />
                </div>
            </section>
            <section className="centre flex flex-col md:flex-row w-full !py-[clamp(40px,6vw,100px)] !pl-[clamp(20px,8vw,100px)] !pr-[clamp(20px,8vw,160px)] gap-[60px]">
                <div className="left-box w-full md:w-[55%] max-h-[510px] aspect-[2/3]">
                    <img className='w-full h-full' src={centre} alt="" />
                </div>
                <div className="right-box w-full md:w-[45%]">
                    <h6 className='!mb-[12px] text-[16px] font-normal text-[#838383] leading-[26px] leading-[100%] !font-raleway'>Heydar Aliyev Centre</h6>
                    <h2 className='!mt-[12px] text-[clamp(20px,4vw,40px)] font-bold !font-dm'>Azerbaijani Architectural Symbol</h2>
                    <p className='!mt-[16px] text-[#191D23] font-light text-[16px] leading-[28px] !font-raleway'>Many of those who happened to see the design of the Heydar Aliyev Center for the first time had hard times to believe that such a project might ever come true.In fact,even in theory ,the erection of the building of a such extraordinary design looked far from being anyhow realistic.</p>
                    <button className='!mt-[48px] !py-[12px] !px-[40px] bg-[#E4C066]'><Link to="" className='text-[#161616] !font-raleway'>Read More</Link></button>
                </div>
            </section>
            <section className="hidden lg:block symbol  !px-[clamp(20px,8vw,180px)] !py-[120px] !mb-[100px]">
                <h6 className='!mb-[12px] text-[16px] font-normal text-[#838383] leading-[26px] !font-raleway'>Symbol</h6>
                <div className="img-box !mt-[100px]">
                    <h2 className='max-w-[450px]  !pt-[17px] text-[clamp(30px,6vw,84px)] font-semibold leading-[100%] text-[#1F1F1F] !font-montserrat'>Symbol of the center</h2>
                    <img src={symbol} alt="" />
                    <p className='text-[#4B4B4B] font-semibold text-[18px] !font-lato'>Azerbaijan is a modern and strong country attached to its past and advancing confidently into the future. <br /> <br />
                        Azerbaijan is a country cherishing its values. Respect for national and moral wealth, history, traditions, the human factor and citizens is our top priority.</p>
                </div>
            </section>

            <section className="lg:hidden symboll  !px-[clamp(20px,8vw,180px)] !py-[clamp(40px,14vw,120px)]">
                <h6 className='!mb-[12px] text-[16px] font-normal text-[#838383] leading-[26px]  !font-raleway'>Symbol</h6>
                <div className="img-box">
                    <h2 className='max-w-[450px]  !pt-[17px] !mb-[30px] text-[clamp(30px,6vw,84px)] font-semibold leading-[100%] text-[#1F1F1F] !font-montserrat'>Symbol of the center</h2>
                    <img className='!mb-[30px]' src={symbol} alt="" />
                    <p className='text-[#4B4B4B] font-semibold text-[16px] !font-lato'>Azerbaijan is a modern and strong country attached to its past and advancing confidently into the future. <br />
                        Azerbaijan is a country cherishing its values. Respect for national and moral wealth, history, traditions, the human factor and citizens is our top priority.</p>
                </div>
            </section>
            <section id='museum' className="museum bg-[#EBEBEB] !px-[clamp(20px,8vw,180px)] !py-[clamp(40px,14vw,120px)]">
                <h6 className='!mb-[20px] text-[16px] font-normal text-[#838383] leading-[26px] !font-raleway'>Symbol</h6>
                <div className="box flex flex-col lg:flex-row gap-[80px] md:gap-[60px]">
                    <div className="left w-[100%]  lg:w-[55%]">
                        <h2 className='!mb-[20px] lg:!mb-[clamp(60px,6vw,160px)] font-bold text-[clamp(20px,6vw,64px)] leading-[120%] !font-dm'>I look at usual things with my unsual eyes.</h2>
                        <div className="img-box">
                            <img className='w-full h-full' src={museum1} alt="" />
                        </div>
                    </div>
                    <div className="right w-[100%] pt-[0px] lg:!pt-[58px]  lg:w-[45%]">
                        <p className='!mb-[20px] md:!mb-[40px] font-normal text-[clamp(18px,6vw,24px)] text-[#4B4B4B] !font-roboto'>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Fusce varius faucibus massa sollicitudin amet augue. Nibh metus a semper purus mauris duis. Lorem eu neque, tristique quis duis. Nibh scelerisque ac adipiscing velit non nulla in amet pellentesque. </p>
                        <p className='!mb-[20px] md:!mb-[clamp(40px,12vw,230px)] font-normal text-[clamp(18px,6vw,24px)] text-[#4B4B4B] !font-roboto'> Sit turpis pretium eget maecenas. Vestibulum dolor mattis consectetur eget commodo vitae. Amet pellentesque sit pulvinar lorem mi a, euismod risus rhoncus. Elementum ullamcorper nec, habitasse vulputate. Eget dictum quis est sed egestas tellus, a lectus. Quam ullamcorper in fringilla arcu aliquet fames arcu.Lacinia eget faucibus urna, nam risus nec elementum cras porta</p>

                        <div className="img-box  relative right-[0px] md:right-[30px]">
                            <img className='w-full h-full' src={museum2} alt="" />
                        </div>
                    </div>
                </div>

            </section>
            <section id='news' className="news bg-[#FAFAFA] !px-[clamp(20px,4vw,120px)] !py-[clamp(40px,4vw,100px)]">
                <div className="top-box flex flex-col md:flex-row md:items-center justify-between !font-dm">
                    <h3 className='font-roboto text-[#232E42] text-[clamp(30px,4vw,48px)] font-semibold leading-[68px] '>News</h3>
                    <Link to='' className='flex items-center gap-[20px]'><span className='font-normal text-[#161616] text-[16px]'>All news</span><img src={arrow} alt="" /></Link>
                </div>
                <div className="news-box flex flex-col gap-[60px] lg:flex-row lg:gap-[20px] !pt-[33px] !font-dm">
                    <div className="box">
                        <img className='!pb-[33px] md:h-[402px] w-[full] !m-[auto]' src={news1} alt="" />
                        <span className='text-[#26262699] font-medium leading-[101%]'>20 December 2023</span>
                        <h3 className='text-[clamp(18px,4vw,24px)] text-[#262626] leading-[29px] !mb-[12px]'>STEVE BARAKATT’S NÉORÉALITÉ WORLD TOUR IS COMING TO HEYDAR ALIYEV CENTER</h3>
                        <p className='m-0 p-0 text-[#696868] text-[clamp(16px,3vw,18px)] font-normal'>Born in 1973 in Quebec, Canada, and raised in a Lebanese family, a musician and composer-producer, Steve Barakatt, is well-known for his performances in classic and jazz genres. His Baku concert consists of two parts.</p>
                    </div>
                    <div className="box">
                        <img className='!pb-[33px] md:h-[402px] w-[full] !m-[auto]' src={news2} alt="" />
                        <span className='text-[#26262699] font-medium leading-[101%]'>20 December 2023</span>
                        <h3 className='text-[clamp(18px,5vw,21px)] text-[#262626] leading-[29px] !mb-[12px]'>THE OPENING CEREMONY OF “UZUN HASAN – RULER OF THE AGHQOYUNLU STATE” TOOK PLACE IN THE HEYDAR ALIYEV CENTER</h3>
                        <p className='m-0 p-0 text-[#696868] text-[clamp(16px,3vw,18px)] font-normal'>The opening ceremony of another unique exhibition – an exhibition that takes you on a tour of Azerbaijani history, “Uzun Hasan – Ruler of the Aghqoyunlu State” was held on 1 November in the Heydar Aliyev Center.</p>
                    </div>
                </div>
            </section>
            <section id='video' className="video !px-[clamp(20px,4vw,120px)] !pt-[clamp(40px,5vw,140px)] !pb-[clamp(40px,4vw,100px)] !font-dm">
                <div className="top-box flex flex-col md:flex-row md:items-center justify-between !pb-[clamp(25px,4vw,49px)] gap-[20px] md:gap[100px]">
                    <h2 className='text-[#232E42] w-[100%] md:w-[80%] lg:[67%] text-[clamp(20px,6vw,50px)] font-semibold leading-[36px] md:leading-[50px]'>Achille Ciio is leading the way in creating
                        unique real estate for Utah residents.</h2>
                    <Link to='' className='flex items-center gap-[20px]'><span className='font-normal text-[#161616] text-[16px]'>All news</span><img src={arrow} alt="" /></Link>
                </div>
                <div className="video-box relative">
                    <video className='w-full h-full object-cover' src="" poster={video}></video>
                    <img className='absolute top-[50%] left-[50%] -translate-x-1/2 -translate-y-1/2 w-[clamp(30px,6vw,68px)]' src={circle} alt="" />
                </div>
            </section>
            <section className="email !px-[clamp(20px,6vw,80px)] !pt-[clamp(40px,8vw,140px)] !pb-[clamp(40px,8vw,180px)] bg-[#FAFAFA]">
                <h6 className='!mb-[12px] text-[#008789] font-normal leading-[26px] !font-raleway'>Symbol</h6>
                <h2 className='!pb-[clamp(30px,6vw,70px)] font-normal text-[clamp(25px,4vw,60px)] leading-[120%] w-[100%] text-[#111111] !font-questrial'>Get promotion and tips and trick about interior design and more direct to your inbox. No spam!</h2>
                <div className='flex items-center justify-between !pb-[40px]'>
                    <p className='text-[#111111] font-normal text-[clamp(20px,4vw,40px)] !font-questrial'>Type your email here</p>
                    <img src={arrow} alt="" />
                </div>
                <hr className='border-[#CCCCCC]' />
                <div className={`icon-box fixed right-[clamp(20px,4vw,80px)] bottom-[clamp(20px,4vw,80px)] !px-[15px] !py-[12px] bg-[#E4C066]  ${scrolling ? 'active' : ''}`} onClick={scrollToTop} >
                    <img className='' src={scroll} alt="" />
                </div>
            </section>
        </>
    )
}

export default Home