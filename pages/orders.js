import React, { useMemo, useState, useEffect } from 'react'
import Table, { indexID } from '@/components/table'
import isAuth from '@/components/isAuth';
import { Api } from '@/services/service';
import { useRouter } from 'next/router'
import moment from 'moment';
import { Drawer, Typography, IconButton, Button } from '@mui/material';
import { IoAddSharp, IoCloseCircleOutline, IoList, IoRemoveSharp } from "react-icons/io5";

function Orders(props) {
    const router = useRouter()
    const [userRquestList, setUserRquestList] = useState([]);
    const [viewPopup, setviewPopup] = useState(false)
    const [popupData, setPopupData] = useState({});
    const [openCart, setOpenCart] = useState(false);
    const [CartItem, setCartItem] = useState(0);
    const [cartData, setCartData] = useState({});
    const [selctDate, setSelctDate] = useState(new Date());
    const [productSearch, setProductSearch] = useState('');
    const [pagination, setPagination] = useState({
        currentPage: "1",
        itemsPerPage: "5",
        totalItems: 0,
        totalPages: 0,
    });

    useEffect(() => {
        getOrderBySeller('', productSearch, pagination.currentPage, pagination.itemsPerPage)
    }, [])

    const getOrderBySeller = async (selctedDate, key, currentPage, itemsPerPage) => {
        const data = {

        }
        if (selctedDate) {
            data.curDate = moment(new Date(selctedDate)).format()
        }
        props.loader(true);
        let url = `getOrderForAdmin?page=${currentPage}&limit=${itemsPerPage}`
        if (key) {
            url = `getOrderForAdmin?key=${key}&page=${currentPage}&limit=${itemsPerPage}`
        }
        Api("post", url, data, router).then(
            (res) => {
                props.loader(false);
                console.log("res================>", res);
                setUserRquestList(res?.data?.products);
                setPagination(res.data.pagination)
            },
            (err) => {
                props.loader(false);
                console.log(err);
                props.toaster({ type: "error", message: err?.message });
            }
        );
    };

    const nextPages = async () => {
        setPagination({
            ...pagination,
            currentPage: Number(pagination.currentPage) + 1
        })
        getOrderBySeller('', productSearch, Number(pagination.currentPage) + 1, pagination.itemsPerPage)
    }

    const prevPages = async () => {
        setPagination({
            ...pagination,
            currentPage: Number(pagination.currentPage) - 1
        })
        getOrderBySeller('', productSearch, Number(pagination.currentPage) - 1, pagination.itemsPerPage)
    }

    const onChanges = async (page) => {
        setPagination({
            ...pagination,
            currentPage: page
        })
        getOrderBySeller('', productSearch, page, pagination.itemsPerPage)
    }

    const limitChanges = async (page) => {
        setPagination({
            ...pagination,
            currentPage: 1,
            itemsPerPage: page
        })
        getOrderBySeller('', productSearch, 1, page)
    }

    const closeDrawer = async () => {
        setOpenCart(false);
        setCartData({});
    }

    function orderId({ value, row }) {
        return (
            < div>
                <p className='text-custom-black text-base font-normal text-center'>{row?.original?.order_id || row?.original?._id}</p>
            </div>
        )
    }

    function name({ value }) {
        return (
            < div>
                <p className='text-custom-black text-base font-normal text-center'>{value}</p>
            </div>
        )
    }

    function email({ value }) {
        return (
            < div>
                <p className='text-custom-black text-base font-normal text-center'>{value}</p>
            </div>
        )
    }

    function date({ value }) {
        return (
            < div>
                <p className='text-custom-black text-base font-normal text-center'>{moment(value).format('DD MMM YYYY')}</p>
            </div>
        )
    }

    function mobile({ value }) {
        return (
            < div>
                <p className='text-custom-black text-base font-normal text-center'>{value}</p>
            </div>
        )
    }

    const info = ({ value, row }) => {
        console.log(row.original)
        return (
            <div className=" p-4  flex items-center  justify-center">
                <button className="h-[38px] w-[93px] bg-[#00000020] text-black text-base	font-normal rounded-[8px]" onClick={() => {
                    setOpenCart(true)
                    setCartData(row.original)
                }}>See</button>
            </div>
        );
    };

    const columns = useMemo(
        () => [
            {
                Header: "Order ID",
                // accessor: "order_id",
                Cell: orderId
                // Cell: indexID,
            },
            {
                Header: "Name",
                accessor: 'user.username',
                Cell: name
            },
            {
                Header: "E-mail",
                accessor: 'user.email',
                Cell: email
            },
            {
                Header: "Date",
                accessor: 'createdAt',
                Cell: date
            },
            {
                Header: "Mobile",
                accessor: 'user.phone',
                Cell: mobile
            },
            {
                Header: "See Details",
                // accessor: "view",
                Cell: info,
            },
        ],
        []
    );

    return (
        <section className=" w-full h-full bg-transparent md:pt-5 pt-5 pb-5 pl-5 pr-5">
            <p className="text-custom-black font-bold  md:text-[32px] text-2xl">Orders</p>

            <section className='px-5 pt-5 md:pb-32 pb-28 bg-white h-full rounded-[12px] overflow-scroll md:mt-5 mt-5'>
                <div className='bg-white border border-custom-lightGrayColor w-full md:h-[70px] rounded-[10px] md:py-0 py-5 md:px-0 px-5'>
                    <div className='md:grid md:grid-cols-10 grid-cols-1 w-full h-full '>
                        <div className='flex md:justify-center justify-start items-center md:border-r md:border-r-custom-lightGrayColor'>
                            <img className='w-[20px] h-[23px]' src='/filterImg.png' />
                        </div>
                        <div className='flex md:justify-center justify-start items-center md:border-r md:border-r-custom-lightGrayColor md:pt-0 pt-5 md:pb-0 pb-3'>
                            <p className='text-custom-black text-sm	font-bold'>Filter By</p>
                        </div>
                        <div className='col-span-8 flex md:flex-row flex-col md:justify-between justify-start md:items-center items-start'>
                            <div className='flex items-center'>
                                <p className='text-custom-black font-semibold text-sm md:pl-3'>Date</p>
                                <input className='text-custom-black ml-3' type='date' placeholder='Date'
                                    value={selctDate}
                                    onChange={(e) => {
                                        setSelctDate(e.target.value);
                                        getOrderBySeller(e.target.value)
                                    }} />
                            </div>
                            <button className="h-[38px] w-[93px] bg-[#00000020] text-black text-base	font-normal rounded-[8px] md:mr-5 md:mt-0 mt-5" onClick={() => { getOrderBySeller(); setSelctDate('') }}>Reset</button>
                        </div>
                    </div>
                </div>

                <Drawer className='' open={openCart} onClose={closeDrawer} anchor={'right'}>
                    <div className='w-[310px] relative'>
                        <div className='w-full p-5'>
                            <div className='!z-50 top-0 w-full border-b border-[#00000050]'>
                                <div className='flex justify-between items-center pb-5 w-full'>
                                    <p className='text-black text-base font-normal'></p>
                                    {/* Items • {CartItem} */}
                                    <IoCloseCircleOutline className='text-black w-5 h-5' onClick={closeDrawer} />
                                </div>
                            </div>

                            {cartData?.productDetail?.map((item, i) => (<div className="w-full" key={i} onClick={() => { router.push(`/orders-details/${cartData?._id}?product_id=${cartData?.productDetail[0]?._id}`) }}>
                                <div className='grid grid-cols-4 w-full gap-2 py-5'>

                                    <div className='flex justify-center items-center'>
                                        <img className='w-[50px] h-[50px] object-contain' src={item?.image[0]} />
                                    </div>
                                    <div className='col-span-2 w-full'>
                                        <p className='text-black text-xs font-normal'>{item?.product?.name}</p>
                                        {item?.color && <div className="flex justify-start items-center gap-1 pt-1">
                                            <p className='text-[#1A1A1A70] text-xs font-normal mr-2'>Colour:</p>
                                            <p className='md:w-[10px] w-[10px] md:h-[10px] h-[10px] rounded-full flex justify-center items-center border border-black' style={{ background: item?.color }}></p>
                                        </div>}
                                        <div className="flex justify-start items-center gap-1">
                                            <p className='text-[#1A1A1A70] text-xs font-normal mr-2'>Quantaty:</p>
                                            <p className='text-black text-base font-normal'>{item?.qty}</p>
                                        </div>
                                    </div>
                                    <div className='flex flex-col justify-start items-end'>
                                        <p className='text-black text-xs font-normal pt-5'>¥{item?.total || item?.price}</p>
                                    </div>
                                </div>
                            </div>))}

                            <div className='mt-5 !z-50 fixed bottom-0  flex flex-col justify-start'>
                                <button className='bg-custom-darkpurple !w-[270px] h-[50px] rounded-[60px] text-white text-lg font-bold flex justify-center items-center mb-5' >¥{cartData?.total}</button>
                            </div>
                        </div>
                    </div>
                </Drawer>

                <div className=''>
                    <div className='flex justify-end items-end  my-5'>
                        <input className="text-black text-base font-normal rounded-md md:w-96 w-full p-2 border border-[#B9B9B9] shadow-sm outline-none" type="search" placeholder='search'
                            value={productSearch}
                            onChange={(e) => {
                                console.log(e.target.value)
                                setProductSearch(e.target.value);
                                setPagination({
                                    ...pagination,
                                    currentPage: 1
                                })
                                getOrderBySeller('', e.target.value, 1, pagination.itemsPerPage)
                            }}
                        />
                    </div>
                    <Table columns={columns} data={userRquestList} nextPages={nextPages} prevPages={prevPages} pagination={pagination} onChanges={onChanges} limitChanges={limitChanges} />
                </div>
            </section>
        </section>
    )
}

export default isAuth(Orders)
