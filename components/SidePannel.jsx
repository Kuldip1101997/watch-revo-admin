
import Link from 'next/link'
import { useRouter } from 'next/router'
import React, { useContext } from 'react'
import { MdDashboard } from 'react-icons/md'
import { ImCross } from 'react-icons/im'
import { userContext } from '@/pages/_app'
import { BiSolidCategory } from "react-icons/bi";
import { IoSettings } from "react-icons/io5";
import { AiFillProduct } from "react-icons/ai";
import { FaCircleQuestion } from "react-icons/fa6";
import { FaShoppingBag } from "react-icons/fa";
import { FaUserTie } from "react-icons/fa";

const SidePannel = ({ setOpenTab, openTab }) => {
    const [user, setUser] = useContext(userContext)
    const router = useRouter();

    const logOutHandler = () => {
        localStorage.removeItem("PBuser")
        localStorage.removeItem("token")
        setUser({})
        router.push('/login')
    }

    const menuItems = [
        {
            href: "/",
            title: "Dashbord",
            img: <MdDashboard className='text-3xl' />,
            access: ["ADMIN", "SELLER"],
        },
        {
            href: "/product",
            title: "Product",
            img: <AiFillProduct className='text-3xl' />,
            access: ["ADMIN", "SELLER"],
        },
        {
            href: "/lottery",
            title: "Lottery",
            img: <AiFillProduct className='text-3xl' />,
            access: ["ADMIN", "SELLER"],
        },
        {
            href: "/orders",
            title: "Orders",
            img: <FaShoppingBag className='text-3xl' />,
            access: ["ADMIN", "SELLER"],
        },
        {
            href: "/categories",
            title: "Categories",
            img: <BiSolidCategory className='text-3xl' />,
            access: ["ADMIN"],
        },
        {
            href: "/settings",
            title: "Settings",
            img: <IoSettings className='text-3xl' />,
            access: ["ADMIN"],
        },
        {
            href: "/content-management",
            title: " Our Content ",
            img: <IoSettings className='text-3xl' />,
            access: ["ADMIN"],
        },
    ];


    return (
        <>
            <div className='xl:w-[250px] fixed top-0 left-0 z-20  md:w-[250px] sm:w-[200px] hidden sm:grid grid-rows-5  overflow-hidden'>
                <div className=''>
                    <div className='bg-custom-darkpurple py-5 pb-[500px]'>

                        <div className='bg-white pt-5 pb-5 row-span-1 flex items-center justify-center cursor-pointer mx-5 rounded' onClick={(() => router.push('/'))}>
                            <img src="/Logo.png" alt="" className='w-[53px] h-[53px] object-contain' />
                        </div>

                        <div className='flex flex-col justify-between row-span-4  w-full'>
                            <ul className='w-full flex flex-col text-left mt-5'>
                                {menuItems.map((item, i) => (
                                    <Link href={item.href}
                                        className={`${item?.access?.includes(user?.type) ? 'flex' : 'hidden'}  items-center mx-10 cursor-pointer group hover:bg-white hover:text-custom-darkpurple  ${router.pathname === item.href ? 'bg-white text-custom-darkpurple rounded-[8px]' : 'text-white'}`}>
                                        <div className=' py-3 font-semibold flex items-center gap-4'>
                                            <div className='w-6'>
                                                {/* {item?.img} */}
                                            </div>
                                            {item?.title}
                                        </div>
                                    </Link>
                                ))}
                            </ul>
                        </div>
                    </div>
                </div>
            </div>

            <div className={`w-full absolute top-0 left-0 z-40 sm:hidden flex flex-col h-screen max-h-screen overflow-hidden  bg-custom-darkpurple ${openTab ? 'scale-x-100' : 'scale-x-0'} transition-all duration-300 origin-left`}>
                <div className='row-span-1  w-full text-white  relative'>
                    <ImCross className='absolute top-4 right-4 z-40 text-2xl' onClick={() => setOpenTab(!openTab)} />
                    <div className='flex items-center gap-3 w-full  p-3'>
                        <div className='bg-white p-1 rounded overflow-hidden'>
                            <img src="/Logo.png" alt="" className='w-[44px] h-[44px] object-contain' />
                        </div>
                        <div className='flex flex-col text-left justify-center'>
                            <p className='-mt-2 text-sm'>{user?.fullName}</p>
                        </div>
                    </div>
                </div>
                <div className='flex flex-col justify-center items-start row-span-2 h-full  w-full'>
                    <ul className='w-full h-full flex flex-col text-left justify-start items-center border-t-2 border-white'>
                        {menuItems.map((item, i) => (<li key={i} className={`${item?.access?.includes(user?.type) ? 'flex' : 'hidden'} w-full items-center text-white cursor-pointer group hover:bg-custom-lightGray hover:text-custom-blue  border-b-2 border-white`}>
                            <div className=' py-2 pl-6 font-semibold flex items-center gap-4 ' onClick={() => setOpenTab(!openTab)}>
                                {/* <div className='w-6'>
                                    {item?.img}
                                </div> */}
                                <Link href={item.href} >{item?.title}</Link>
                            </div>
                        </li>))}
                    </ul>
                </div>
            </div>

        </>
    )
}

export default SidePannel