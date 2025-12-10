import React, { useState, useMemo, useEffect } from 'react'
import { useRouter } from 'next/router'
import { Api } from '@/services/service';
import Table, { indexID } from '@/components/table';
import { RxCrossCircled } from 'react-icons/rx';
// import SelectSearch from 'react-select-search';
// import 'react-select-search/style.css'
// import { IoCloseCircleOutline } from "react-icons/io5";

function LotteryDetails(props) {
    const router = useRouter()
    console.log(router?.query?.id)
    const [lotteryDetailsList, setLotteryDetailsList] = useState([]);
    const [lotteryId, setLotteryId] = useState(router?.query?.id);
    // const [lotteryDetailsData, setLotteryDetailsData] = useState([]);

    // const [viewPopup, setviewPopup] = useState(false)
    // const [ticketNumberList, setTicketNumberList] = useState([]);
    // const [selectTicketNumberSearch, setSelectTicketNumberSearch] = useState([]);

    // useEffect(() => {
    //     getTicketNumber()
    // }, [])

    useEffect(() => {
        if (router?.query?.id) {
            getRequestLotteryById()
        }
    }, [router?.query?.id])

    const getRequestLotteryById = async () => {
        props.loader(true);
        Api("get", `getRequestLotteryById/${router?.query?.id}`, '', router).then(
            (res) => {
                props.loader(false);
                console.log("res================>", res);
                setLotteryDetailsList(res?.data);
                // setLotteryDetailsData(res?.data);
            },
            (err) => {
                props.loader(false);
                console.log(err);
                props.toaster({ type: "error", message: err?.message });
            }
        );
    };

    // const getTicketNumber = async () => {
    //     props.loader(true);
    //     Api("get", `getTicketNumber`, '', router).then(
    //         (res) => {
    //             props.loader(false);
    //             console.log("res================>", res);
    //             console.log(res?.data)
    //             const d = res?.data.map(f => { return { name: f.ticketnumber, value: f.ticketnumber } })
    //             setTicketNumberList(d);
    //         },
    //         (err) => {
    //             props.loader(false);
    //             console.log(err);
    //             props.toaster({ type: "error", message: err?.message });
    //         }
    //     );
    // };

    const image = ({ value, row }) => {
        // console.log(row?.original?.prize[0]?.product?.image[0])
        return (
            <div className="p-4 flex items-center justify-center">
                {/* {row?.original?.prize[0]?.product?.image[0] && <img className='h-[76px] w-[76px] object-contain rounded-[10px]' src={row?.original?.prize[0]?.product?.image[0]} />} */}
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
        console.log(row?.original)
        return (
            <div className="p-4 flex flex-col items-center justify-center">
                {
                    row?.original?.ticketnumber.map((item, i) => (<p key={i} className="text-black text-base font-normal text-center md:w-[125px] break-words text-wrap">{item}</p>))
                }
                {/* overflow-hidden text-clip */}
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

      const userDetails = ({ value }) => {
        return (
            <div className="p-4 flex flex-col items-center justify-center">
                <p className="text-black text-base font-normal">{value.name}</p>
                 <p className="text-black text-base font-normal">{value?.phone}</p>
            </div>
        );
    };

    const actionHandler = ({ value, row }) => {
        return (
            <>
                {/* <div className="bg-custom-offWhiteColor flex items-center  justify-evenly  border border-custom-offWhite rounded-[10px] md:mr-[10px] mr-[10px]">
                <div className="py-[10px] w-[50%] items-center flex justify-center cursor-pointer" onClick={() => { router.push(`add-lottery?id=${row.original._id}`) }}>
                    <FiEdit className="text-[22px]  " />
                </div>
                <div className="py-[10px] border-l-[1px] border-custom-offWhite w-[50%] items-center flex justify-center">
                    <RiDeleteBinLine className="text-[red] text-[24px] cursor-pointer" onClick={() => deleteProduct(row.original._id)} />
                </div>
                <div className="py-[10px] border-l-[1px] border-custom-offWhite w-[50%] items-center flex justify-center" onClick={() => { router.push(`lottery-details/${row.original._id}`) }}>
                    <FaEye className="text-black text-[24px] cursor-pointer" />
                </div>
            </div> */}
            </>
        );
    };


    const columns = useMemo(
        () => [
            // {
            //     Header: "Image",
            //     accessor: "username",
            //     Cell: image,
            // },
            {
                Header: "ID",
                // accessor: "_id",
                Cell: indexID,
            },
             {
                Header: "User",
                accessor: "user",
                Cell: userDetails,
            },
            {
                Header: "Quantity",
                accessor: "quantity",
                Cell: productName,
            },
            {
                Header: "Ticket Number",
                accessor: "ticketnumber",
                Cell: category,
            },
            {
                Header: "Price",
                accessor: "total",
                Cell: price,
            },
            // {
            //     Header: "ACTION",
            //     Cell: actionHandler,
            // },
        ],
        []
    );

    // const closeIcons = (imagesArr, i) => {
    //     let d = ticketNumberList
    //     let d1 = selectTicketNumberSearch
    //     if (i !== -1) {
    //         d.splice(i, 1);
    //         d1.splice(i, 1);
    //     }
    //     setTicketNumberList([...d])
    //     setSelectTicketNumberSearch([...d1])
    //     console.log(d)
    // }

    return (
        <div className=" w-full h-full bg-transparent md:pt-5 pt-5 pb-5 ">

            {/* {viewPopup && (<div className="fixed top-0 left-0 w-screen h-screen bg-black/30 flex justify-center items-center z-50">
                <div className="relative w-[300px] md:w-[900px] h-auto  bg-white rounded-[15px] m-auto">
                    <div className="absolute top-2 right-2 p-1 rounded-full  text-black w-8 h-8 cursor-pointer" onClick={() => setviewPopup(!viewPopup)}>
                        <RxCrossCircled className="h-full w-full font-semibold " />
                    </div>

                    <div className='px-5 py-10'>
                        <div className='md:px-0 px-5'>
                            <p className='text-black text-[11px] font-normal mb-2 md:mt-0 mt-5'>Choose Ticket Number</p>
                            <SelectSearch search={true}
                                options={ticketNumberList}
                                value={selectTicketNumberSearch}
                                onChange={((e) => {
                                    console.log('category=================>', e)
                                    let d = selectTicketNumberSearch || []
                                    d.push(e)
                                    setSelectTicketNumberSearch([...d])
                                })}
                                name="language" placeholder="Choose your ticket number list" />
                        </div>

                        <div className="md:grid md:grid-cols-3 grid-cols-1 w-full md:gap-5 gap-5 md:pb-0 md:p-0 p-5 mt-5">
                            {selectTicketNumberSearch.map((item, i) => (
                                <div key={i} className="bg-custom-offWhite w-full rounded-[20px]  p-5 !gap-5 relative">
                                    <IoCloseCircleOutline className='text-red-700 cursor-pointer h-5 w-5 absolute top-[20px] right-[20px]' onClick={() => { closeIcons(item, i) }} />
                                    <p className="text-lg text-black font-normal">{item}</p>
                                </div>
                            ))}
                        </div>

                    </div>

                </div>
            </div>)} */}

            <div className='md:pt-[0px] pt-[0px] h-full'>
                <p className="text-black font-bold md:text-[32px] text-2xl px-5">Lottery Ticket List - {router.query.slug}</p>
                <div className="bg-white h-full pt-5 md:pb-32 pb-28  px-5  rounded-[12px] overflow-scroll md:mt-5 mt-5">
                    <div className="">
                        <div className='flex justify-end items-end gap-3'>
                            <button className='text-white bg-custom-darkpurple px-5 py-2 rounded' onClick={() => { router.push(`/choose-winners/${router?.query?.id}`) }}>Choose Winners</button>
                        </div>
                        <Table columns={columns} data={lotteryDetailsList} />
                    </div>
                </div>
            </div>
        </div>
    )
}

export default LotteryDetails
