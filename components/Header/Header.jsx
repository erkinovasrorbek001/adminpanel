import React, { useState, useEffect } from 'react';
import { LuSettings2 } from "react-icons/lu";
import { CiSearch } from "react-icons/ci";
import { IoIosSettings } from "react-icons/io";
import { FaHeart } from "react-icons/fa";
import { IoMdNotifications } from "react-icons/io";
import styles from '../../styles/Header.module.css';
import Img from '../../public/Image.png'
import Image from 'next/image';
import Tooltip from '@mui/material/Tooltip';

function Header() {


  return (
    <div className='Header '>
      <div className='Header__container  bg-[#111] text-white  shadow-md py-5 px-3'>
        <nav className='Header__nav max-w-[1300px]  px-1 mx-auto flex items-center justify-between'>
          <div className='Header__img'>
            <a href="#" className={styles.a}>
              MORENT
            </a>
          </div>

          <div className='Header__input mr-auto ml-5 max-[700px]:hidden items-center border px-3 py-1 rounded-[25px] flex gap-3'>
            <CiSearch className='text-[25px]' />
            <input
              type="text"
              className='outline-none border-none w-[300px]'
              placeholder='Search something here'
            />
            <LuSettings2 className='duration-500 rounded-[30px] w-10 h-10 p-2 hover:bg-gray-400 hover:text-white' />
          </div>
          

          <div className='Header__icons flex items-center gap-3'>
            <Tooltip title="Like" placement="top" arrow>
              <span>
                <FaHeart className='text-[30px] max-[800px]:hidden text-red-600 border w-10 duration-500 hover:text-sky-500 h-10 rounded-full p-2 cursor-pointer' />
              </span>
            </Tooltip>

            <Tooltip title="Notifications" placement="top" arrow>
              <span>
                <IoMdNotifications className='text-[30px] max-[830px]:hidden text-[#596780] border w-10 h-10 rounded-full p-2 cursor-pointer' />
              </span>
            </Tooltip>

            <Tooltip title="Settings" placement="top" arrow>
              <span>
                <IoIosSettings className='text-[30px] max-[875px]:hidden border w-10 h-10 text-[#596780] rounded-full p-2 cursor-pointer' />
              </span>
            </Tooltip>
          </div>

          <div className='ml-2'>
            <Image
              src={Img}
              width={50}
              height={50}
              alt='logo'
              className='rounded-full'
            />
          </div>
          
        </nav>
      <div className='hidden max-[700px]:block px-3 mr-auto py-2 mx-auto'>
  <div className='Header__input mr-auto mx-auto items-center border px-3 py-1 rounded-[25px] flex gap-3'>
    <CiSearch className='text-[35px]' />
    <input
      type="text"
      className='outline-none block w-full border-none'
      placeholder='Search something here'
    />
    <LuSettings2 className='duration-500 rounded-[30px] w-13 h-10 p-2 hover:bg-gray-400 hover:text-white' />
  </div>
</div>

      </div>
    </div>
  );
}

export default Header;
