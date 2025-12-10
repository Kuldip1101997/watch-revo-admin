import React, { useMemo, useState, useEffect, useContext } from 'react'
import Table from '@/components/table'
import { FiEdit } from "react-icons/fi";
import { RiDeleteBinLine } from "react-icons/ri";
import { Api } from '@/services/service';
import { useRouter } from 'next/router'
import Swal from "sweetalert2";
import { userContext } from './_app';
import isAuth from '@/components/isAuth';
import { RxCrossCircled } from 'react-icons/rx';
import FormGroup from '@mui/material/FormGroup';
import FormControlLabel from '@mui/material/FormControlLabel';
import Checkbox from '@mui/material/Checkbox';
import { FaEye } from "react-icons/fa";

function Lottery(props) {
    const router = useRouter()
    const [productsList, setProductsList] = useState([]);
    const [user, setUser] = useContext(userContext);
    const [selectedNewSeller, setSelectedNewSeller] = useState([])
    const [popupData, setPopupData] = useState({});
    const [viewPopup, setviewPopup] = useState(false)
    const [productSearch, setProductSearch] = useState('')
    const [pagination, setPagination] = useState({
        currentPage: "1",
        itemsPerPage: "5",
        totalItems: 0,
        totalPages: 0,
    })

    useEffect(() => {
        getLottery(productSearch, pagination.currentPage, pagination.itemsPerPage)
    }, [])

    const getLottery = async (key, currentPage, itemsPerPage) => {
        props.loader(true);
        let url = `getLotteryForAdmin?page=${currentPage}&limit=${itemsPerPage}`
        if (key) {
            url = `getLotteryForAdmin?key=${key}&page=${currentPage}&limit=${itemsPerPage}`
        }
        Api("get", url, router).then(
            (res) => {
                props.loader(false);
                console.log("res================>", res);
                setProductsList(res?.data?.products);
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
        getLottery(productSearch, Number(pagination.currentPage) + 1, pagination.itemsPerPage)
    }

    const prevPages = async () => {
        setPagination({
            ...pagination,
            currentPage: Number(pagination.currentPage) - 1
        })
        getLottery(productSearch, Number(pagination.currentPage) - 1, pagination.itemsPerPage)
    }

    const onChanges = async (page) => {
        setPagination({
            ...pagination,
            currentPage: page
        })
        getLottery(productSearch, page, pagination.itemsPerPage)
    }

    const limitChanges = async (page) => {
        setPagination({
            ...pagination,
            currentPage: 1,
            itemsPerPage: page
        })
        getLottery(productSearch, 1, page)
    }

    const deleteProduct = (_id) => {
        Swal.fire({
            title: "Are you sure?",
            text: "You want to proceed with the deletion? change this to You want to proceed with the delete?",
            icon: "warning",
            showCancelButton: true,
            cancelButtonColor: "#d33",
            confirmButtonText: "Delete"
        })
            .then(function (result) {
                if (result.isConfirmed) {

                    const data = {
                        _id,
                    };

                    props.loader(true);
                    Api("delete", `deleteLottery/${_id}`, data, router).then(
                        (res) => {
                            console.log("res================>", res.data?.meaasge);
                            props.loader(false);

                            if (res?.status) {
                                getLottery()
                                props.toaster({ type: "success", message: res.data?.meaasge });
                            } else {
                                console.log(res?.data?.message);
                                props.toaster({ type: "error", message: res?.data?.meaasge });
                            }
                        },
                        (err) => {
                            props.loader(false);
                            console.log(err);
                            props.toaster({ type: "error", message: err?.data?.meaasge });
                            props.toaster({ type: "error", message: err?.meaasge });
                        }
                    );

                } else if (result.isDenied) {
                    // setFullUserDetail({})
                }
            });
    };

    const addNewItem = async () => {
        const { _id, sponsered, is_verified, is_quality } = popupData
        const data = {
            sponsered,
            is_verified,
            is_quality,
            id: _id,
        }
        props.loader(true);
        Api("post", 'updateProduct', data, router).then(
            (res) => {
                props.loader(false);
                console.log("res================>", res);
                if (res.status) {
                    props.toaster({ type: "success", message: 'Item updated successfully' });
                    setPopupData({});
                    setviewPopup(false);
                    getProduct();
                }
                else {
                    props.toaster({ type: "error", message: res?.data?.message });
                }
            },
            (err) => {
                props.loader(false);
                console.log(err);
                props.toaster({ type: "error", message: err?.message });
            }
        );
    }

    const imageOnError = (event) => {
        event.currentTarget.src = "/watchImg.png";
        // event.currentTarget.className = "error";
    };

    const image = ({ value, row }) => {
        return (
            <div className="p-4 flex items-center justify-center">
                <img className='h-[76px] w-[76px] object-contain rounded-[10px]' src={row?.original?.prize[0]?.product_image || row?.original?.prize[0]?.product?.image[0]} />
            </div>
        );
    };

    const productName = ({ value }) => {
        return (
            <div className="p-4 flex flex-col items-center justify-center">
                <p className="text-black text-base font-normal">{value}</p>
            </div>
        );
    };

    const category = ({ row, value }) => {
        return (
            <div className="p-4 flex flex-col items-center justify-center">
                <p className="text-black text-base font-normal">{value}</p>
            </div>
        );
    };

    const price = ({ value }) => {
        return (
            <div className="p-4 flex flex-col items-center justify-center">
                <p className="text-black text-base font-normal">{value}</p>
            </div>
        );
    };

    const actionHandler = ({ value, row }) => {
        return (
            <div className='flex justify-center items-center w-full'>
                <div className="bg-custom-offWhiteColor flex items-center  justify-evenly  border border-custom-offWhite rounded-[10px] md:mr-[10px] mr-[10px] md:w-[80%] w-full">
                    <div className="py-[10px] w-[50%] items-center flex justify-center cursor-pointer md:mx-0 mx-5"
                        onClick={() => { router.push(`add-lottery?id=${row.original._id}`) }}
                    >
                        <FiEdit className="text-[22px]" />
                    </div>
                    <div className="py-[10px] border-l-[1px] border-custom-offWhite w-[50%] items-center flex justify-center md:mr-0 mr-5 md:pl-0 pl-5">
                        <RiDeleteBinLine className="text-[red] text-[24px] cursor-pointer" onClick={() => deleteProduct(row.original._id)} />
                    </div>
                    <div className="py-[10px] border-l-[1px] border-custom-offWhite w-[50%] items-center flex justify-center md:mr-0 mr-5 md:pl-0 pl-5" onClick={() => { router.push(`lottery-details/${row.original._id}?slug=${row.original.slug}`) }}>
                        <FaEye className="text-black text-[24px] cursor-pointer" />
                    </div>
                </div>
            </div>
        );
    };

    const columns = useMemo(
        () => [
            {
                Header: "ID",
                accessor: "slug",
                Cell: productName,
            },
            {
                Header: "Image",
                accessor: "product_image",
                Cell: image,
            },
            {
                Header: "Capacity",
                accessor: "capacity",
                Cell: productName,
            },
            {
                Header: "SoldTicket",
                accessor: "soldTicket",
                Cell: category,
            },
            {
                Header: "Price",
                accessor: "price",
                Cell: price,
            },
            {
                Header: "Action",
                Cell: actionHandler,
            },
        ],
        [selectedNewSeller]
    );

    return (
        <div className=" w-full h-full bg-transparent md:pt-5 pt-5 pb-5 pl-5 pr-5">
            {viewPopup && (<div className="fixed top-0 left-0 w-screen h-screen bg-black/30 flex justify-center items-center z-50">
                <div className="relative w-[300px] md:w-[360px] h-auto  bg-white rounded-[15px] m-auto">
                    <div className="absolute top-2 right-2 p-1 rounded-full  text-black w-8 h-8 cursor-pointer" onClick={() => setviewPopup(!viewPopup)}>
                        <RxCrossCircled className="h-full w-full font-semibold " />
                    </div>

                    <div className='px-5 py-10'>
                        <div className=' w-full flex gap-2 pb-5'>
                            <img src={popupData?.varients[0].image[0]} className='h-[76px] w-[76px] rounded-[10px]' />
                            <div className='col-span-2 w-full flex flex-col justify-start items-start'>
                                <p className="text-base font-bold text-custom-black">{popupData?.name}</p>
                                <p className="text-base font-semibold text-custom-newBlack pt-2">{popupData?.email}</p>
                                <p className="text-sm font-semibold text-custom-black pt-2">{popupData?.number}</p>
                            </div>
                        </div>

                        <FormGroup>
                            <FormControlLabel control={<Checkbox checked={popupData?.sponsered} onChange={(e, sponsered) => { setPopupData({ ...popupData, sponsered }) }} />} label="is sponsered?" />
                            <FormControlLabel control={<Checkbox checked={popupData?.is_verified} onChange={(e, is_verified) => { setPopupData({ ...popupData, is_verified }) }} />} label="is verified?" />
                            <FormControlLabel control={<Checkbox checked={popupData?.is_quality} onChange={(e, is_quality) => { setPopupData({ ...popupData, is_quality }) }} />} label="is quality?" />
                        </FormGroup>

                        <div className='flex flex-row justify-start items-start pt-5 gap-5'>
                            <button className='text-white text-lg font-bold w-full h-[50px] rounded-[12px] bg-custom-darkpurple' onClick={() => { addNewItem() }}>Submit</button>
                        </div>
                    </div>
                </div>
            </div>)}

            <div className='md:pt-[0px] pt-[0px] h-full'>
                <p className="text-black font-bold md:text-[32px] text-2xl">Lottery</p>
                <div className="bg-white h-full pt-5 md:pb-32 pb-28  px-5  rounded-[12px] overflow-scroll md:mt-5 mt-5">
                    <div className="">
                        <div className='flex justify-end items-end gap-3'>
                            <button className='text-white bg-custom-darkpurple px-5 py-2 rounded' onClick={() => router.push("/add-lottery")}>Add Lottery</button>
                        </div>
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
                                    getLottery(e.target.value, 1, pagination.itemsPerPage)
                                }} />
                        </div>
                        <Table columns={columns} data={productsList} nextPages={nextPages} prevPages={prevPages} pagination={pagination} onChanges={onChanges} limitChanges={limitChanges} />
                    </div>
                </div>
            </div>
        </div>
    )
}

export default isAuth(Lottery);
