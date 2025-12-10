import React, { useState, useEffect } from 'react'
import { Api } from '@/services/service';
import { useRouter } from 'next/router'
import SelectSearch from 'react-select-search';
import 'react-select-search/style.css'
import { IoCloseCircleOutline } from "react-icons/io5";
import { produce } from "immer";

function ChooseWinners(props) {
    const router = useRouter()
    const [ticketNumberList, setTicketNumberList] = useState([]);
    const [selectTicketNumberSearch, setSelectTicketNumberSearch] = useState([]);
    const [lotteryId, setLotteryId] = useState([]);
    const [mainNumberList, setMainNumberList] = useState([])

    useEffect(() => {
        if (router?.query?.id) {
            getTicketNumber()
        }
    }, [router?.query?.id])

    useEffect(() => {
        if (router?.query?.id) {
            getLotteryById()
        }
    }, [router?.query?.id])

    const getRandomSublist = (mainList, count) => {
        const outList = [...new Set(lotteryId.flatMap(item => item.winnersUser))];
        let superList = []
        mainList.forEach(f => { if (!outList.includes(f)) { superList.push(f) } })
        console.log(superList)
        if (superList.length > 0) {
            return superList.sort(() => Math.random() - 0.5).slice(0, count);
        }
        return []
    }

    const getLotteryById = async () => {
        props.loader(true);
        Api("get", `getLotteryById/${router?.query?.id}`, '', router).then(
            (res) => {
                props.loader(false);
                console.log("res================>", res);
                setLotteryId(res?.data?.prize);
            },
            (err) => {
                props.loader(false);
                console.log(err);
                props.toaster({ type: "error", message: err?.message });
            }
        );
    };

    const getTicketNumber = async () => {
        props.loader(true);
        Api("get", `getTicketNumber/${router?.query?.id}`, '', router).then(
            (res) => {
                props.loader(false);
                console.log("res================>", res);
                console.log(res?.data)
                const d = res?.data.map(f => { return { name: f.ticketnumber, value: f.ticketnumber } })
                setTicketNumberList(d);
                setMainNumberList(d)
            },
            (err) => {
                props.loader(false);
                console.log(err);
                props.toaster({ type: "error", message: err?.message });
            }
        );
    };

    const updateLottery = async () => {
        // if (lotteryId?.length > 0) {
        //     props.toaster({ type: "error", message: '' });
        //     return
        // }
        const data = {
            id: router?.query?.id,
            prize: lotteryId,
        };
        console.log(data.prize)
        // return
        props.loader(true);
        Api("post", "updateLottery", data, router).then(
            (res) => {
                props.loader(false);
                console.log("res================> careate Product :: ", res);
                if (res.status) {
                    props.toaster({ type: "success", message: res.data?.message });
                } else {
                    props.toaster({ type: "error", message: res?.data?.message });
                }
            },
            (err) => {
                props.loader(false);
                console.log(err);
                props.toaster({ type: "error", message: err?.message });
            }
        );
    };

    return (
        <div className=" w-full h-full bg-transparent md:pt-5 pt-5 pb-5 pl-5 pr-5">
            <div className='md:pt-[0px] pt-[0px] h-full'>
                <p className="text-black font-bold md:text-[32px] text-2xl">Choose Winners</p>
                <div className="bg-white h-full md:pt-0 pt-0 md:pb-32 pb-28  px-5  rounded-[12px] overflow-scroll md:mt-5 mt-5">

                    {lotteryId.map((item, i) => (<div key={i} className='px-0 py-0'>
                        <div className='md:px-0 px-0 md:pt-5'>
                            <div className='flex justify-between'>
                                <p className='text-black text-[16px] font-normal mb-2 md:mt-0 mt-5'>{item?.prizeNumber}</p>
                                {item.type !== 'product' && <button
                                    className='border-2 border-custom-darkpurple text-custom-darkpurple rounded-md p-2'
                                    onClick={() => {
                                        setLotteryId(
                                            produce((draft) => {
                                                draft[i].winnersUser = getRandomSublist(mainNumberList.map(f => f.value), item.person);
                                            })
                                        );

                                    }}>Choose Random</button>}
                            </div>

                            {item.type === 'product' && <SelectSearch search={true}
                                options={ticketNumberList}
                                value={item?.winnersUser || ''}
                                onChange={((e) => {
                                    if (Number(item.person) !== item?.winnersUser?.length) {
                                        setLotteryId(
                                            produce((draft) => {
                                                draft[i].winnersUser.push(e);
                                            })
                                        );
                                    } else {
                                        props.toaster({ type: "error", message: `This prize is for ${item.person} persons only` });
                                    }
                                })}
                                name="language" placeholder="Choose your ticket number list" />}
                        </div>

                        <div className="grid md:grid-cols-4 grid-cols-1 w-full md:gap-5 gap-5 md:pb-0 md:p-0 p-0 mt-5">
                            {item?.winnersUser.map((items, inx) => (
                                <div key={inx} className="bg-custom-darkpurple w-full rounded-[5px] p-[10px] !gap-5 relative">
                                    <IoCloseCircleOutline className='text-white cursor-pointer h-5 w-5 absolute top-[14px] right-[10px]' onClick={() => {
                                        const nextState = produce(item?.winnersUser, draftState => {
                                            if (inx !== -1) {
                                                draftState.splice(inx, 1);
                                            }
                                        })
                                        // let nextState = item?.winnersUser.filter(f => f !== items);
                                        setLotteryId(
                                            produce((draft) => {
                                                draft[i].winnersUser = nextState
                                            })
                                        );
                                    }} />
                                    <p className="text-lg text-white font-normal">{items}</p>
                                </div>
                            ))}
                        </div>
                    </div>))}

                    <div className='flex justify-center items-center mt-5'>
                        <button className="bg-custom-darkpurple md:h-[50px] h-[40px] md:w-[188px] w-full rounded-[5px] md:text-xl text-base text-white font-normal" onClick={() => { updateLottery() }}>Set Winners</button>
                    </div>

                </div>
            </div>
        </div>
    )
}

export default ChooseWinners
