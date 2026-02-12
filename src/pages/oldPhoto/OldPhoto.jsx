import React, { useState } from 'react'
import Title from '../../components/title/Title'
import old1 from '../../assets/photos/old1.png'
import old2 from '../../assets/photos/old2.png'
import old3 from '../../assets/photos/old3.png'
import old4 from '../../assets/photos/old4.png'
import old5 from '../../assets/photos/old5.png'
import old6 from '../../assets/photos/old6.png'
import old7 from '../../assets/photos/old7.png'
import old8 from '../../assets/photos/old8.png'
import old9 from '../../assets/photos/old9.png'
import old10 from '../../assets/photos/old10.png'
import left from '../../assets/svgs/left.svg'
import right from '../../assets/svgs/rightt.svg'
import './oldPhoto.scss'
import { Modal } from 'antd'
import { Swiper, SwiperSlide } from 'swiper/react'
import 'swiper/css';
import { Navigation } from 'swiper/modules'
const images = [old1, old2, old3, old4, old5, old6, old7, old8, old9, old10]
const OldPhoto = () => {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const showModal = () => {
        setIsModalOpen(true);
    };
    const handleOk = () => {
        setIsModalOpen(false);
    };
    const handleCancel = () => {
        setIsModalOpen(false);
    };
    return (
        <div className='!pt-[100px]'>
            <Title title='photos of Heydar Aliyev 1923-1969' />
            <div className="boxes !pt-[46px] w-[85%] !m-[auto] !pb-[135px]">
                <div className="v columns-1 sm:columns-2 md:columns-3 gap-x-[21px] !space-y-[18px]">
                    {images.map((img, i) => (
                        <img onClick={showModal} key={i} src={img} className="w-full break-inside-avoid" />
                    ))}
                    <Modal

                        open={isModalOpen}
                        onOk={handleOk}
                        onCancel={handleCancel}
                        footer={null}
                        className='modal rounded-none'

                        centered           
                    >
                        <Swiper
                            className='swi'
                            modules={[Navigation]}
                            navigation={{
                                prevEl: '#left_one',
                                nextEl: '#right_one'
                            }}
                            loop={true}>
                            <SwiperSlide>
                                <img src={old10} alt="" />
                            </SwiperSlide>
                        </Swiper>
                        <div className="buttons">
                            <img id='left_one' className='icon1' src={left} alt="" />
                            <img id='right_one' className='icon2' src={right} alt="" />
                        </div>
                    </Modal>
                </div>
            </div>
        </div>
    )
}
export default OldPhoto