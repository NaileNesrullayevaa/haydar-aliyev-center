import React, { useState } from 'react'
import './gallery.scss'
import gallery1 from '../../assets/photos/gallery1.png'
import gallery2 from '../../assets/photos/gallery2.png'
import gallery3 from '../../assets/photos/gallery3.png'
import gallery4 from '../../assets/photos/gallery4.png'
import gallery5 from '../../assets/photos/gallery5.png'
import gallery6 from '../../assets/photos/gallery6.png'
import gallery7 from '../../assets/photos/gallery7.png'
import gallery8 from '../../assets/photos/gallery8.png'
import gallery9 from '../../assets/photos/gallery9.png'
import gallery10 from '../../assets/photos/gallery10.png'
import gallery11 from '../../assets/photos/gallery11.png'
import gallery12 from '../../assets/photos/gallery12.png'
import gallery13 from '../../assets/photos/gallery13.png'
import gallery14 from '../../assets/photos/gallery14.png'
import gallery15 from '../../assets/photos/gallery15.png'
import gallery16 from '../../assets/photos/gallery16.png'
import gallery17 from '../../assets/photos/gallery17.png'
import gallery18 from '../../assets/photos/gallery18.png'
import gallery19 from '../../assets/photos/gallery19.png'
import gallery20 from '../../assets/photos/gallery20.png'
import { FaArrowLeftLong } from "react-icons/fa6";

import { FaArrowRightLong } from "react-icons/fa6";


const Gallery = () => {
    const images = [
        gallery1, gallery2, gallery3, gallery4, gallery5,
        gallery6, gallery7, gallery8, gallery9, gallery10,
        gallery11, gallery12, gallery13, gallery14, gallery15,
        gallery16, gallery17, gallery18, gallery19, gallery20
    ]

    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 5;
    const indexOfLast = currentPage * itemsPerPage;
    const indexOfFirst = indexOfLast - itemsPerPage;
    const currentImages = images.slice(indexOfFirst, indexOfLast);
    const totalPages = Math.ceil(images.length / itemsPerPage);
    return (
        <div className='!px-[clamp(20px,6vw,80px)] !pt-[clamp(140px,8vw,174px)] !pb-[clamp(40px,6vw,134px)]'>
            <h1 className='!mb-[clamp(20px,5vw,74px)] text-[clamp(20px,6vw,96px)] w-[50%] font-extralight leading-[86%] uppercase'>
                Photo Gallery
            </h1>
            <hr className='!mb-[22px] border-[#CCCCCC]' />
            <div className="!mb-[24px] links flex flex-wrap gap-[clamp(15px,4vw,27px)] text-[#AEAEAE] font-normal text-[24px] leading-[100%]">
                <a className='text-[#000]' href="#">All</a>
                <a href="#">Exterior</a>
                <a href="#">Interior</a>
                <a href="#">Museum</a>
                <a href="#">Hall</a>
            </div>
            <div className="columns-1 sm:columns-2 lg:columns-3 gap-4 !pb-[clamp(40px,6vw,134px)]">
                {currentImages.map((img, i) => (
                    <img
                        key={i}
                        src={img}
                        alt=""
                        className="w-full !mb-4"
                    />
                ))}
            </div>
            <div className="pagination">
                <div className="pagination flex items-center justify-center mt-6 gap-4">
                    <span className="text-lg font-medium !mr-[38px] text-[32px] text-[#E0E0E0] font-normal">
                        <span className="text-[#333333]">
                            {currentPage}
                        </span>{" "}
                        /
                        {totalPages}
                    </span>
                    <button
                        onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                        disabled={currentPage === 1}
                        className={`px-3 py-1 border border-[#F2F2F2] !p-[19px] ${currentPage === 1 ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}`}
                    >
                        <FaArrowLeftLong style={{ fontSize: '22px', color: '#333333' }} className='font-normal' />
                    </button>
                    <button
                        onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                        disabled={currentPage === totalPages}
                        className={`px-3 py-1 border border-[#F2F2F2] !p-[19px] ${currentPage === totalPages ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}`}
                    >
                        <FaArrowRightLong style={{ fontSize: '22px', color: '#333333' }} className='font-normal' />
                    </button>
                </div>

            </div>
        </div>
    )
}
export default Gallery
