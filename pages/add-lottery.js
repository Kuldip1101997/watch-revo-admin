import React, { useContext, useRef, useState, useEffect } from 'react'
import { IoAddSharp, IoCloseCircleOutline } from "react-icons/io5";
import { userContext } from "./_app";
import { useColor } from "react-color-palette";
import "react-color-palette/css";
import { Api, ApiFormData } from "@/services/service";
import { useRouter } from "next/router";
import { produce } from "immer";
import isAuth from "@/components/isAuth";
import { IoIosClose } from "react-icons/io";



function AddLottery(props) {
    const router = useRouter();
    console.log(router);
    console.log(router?.query?.id);
    const f = useRef(null);
    const [addProductsData, setAddProductsData] = useState({
        price: "",
        capacity: "",
        rank_type: "",
        prize: [
            {
                type: "",
                product: "",
                prizeNumber: "",
                point: "",
                person: "",
            }
        ],
    });

    const [productsData, setProductsData] = useState([]);
    const [user, setUser] = useContext(userContext);

    const [varients, setvarients] = useState([
        {
            // color: "",
            image: [],
            // selected: [],
        },
    ]);
    const [openPopup, setOpenPopup] = useState(false);
    const [color, setColor] = useColor("#000000");
    const [currentIndex, setCurrentIndex] = useState(0);
    const [singleImg, setSingleImg] = useState("");

    const handleClose = () => {
        setOpenPopup(false);
    };

    // useEffect(() => {
    //     getProduct();
    // }, []);

    useEffect(() => {
        if (router?.query?.id) {
            getLotteryById();
        }
    }, []);

    const formatDate = (date) => {
        if (!date) return "";
        const d = new Date(date);
        return d.toISOString().split("T")[0];
    };

    const getLotteryById = async (id) => {
        props.loader(true);
        Api("get", `getLotteryById/${router?.query?.id}`, "", router).then(
            (res) => {
                props.loader(false);
                console.log("res================>", res);
                if (res?.status) {
                    console.log(res?.data)
                    res?.data?.prize.forEach(f => {
                        if (f.product) {
                            f.product = f.product._id
                        }

                    })
                    setAddProductsData({
                        // name: res?.data?.name,
                        // category: res?.data?.category?._id,
                        // categoryName: res?.data?.category?.name,
                        price: res?.data?.price,
                        capacity: res?.data?.capacity,
                        prize: res?.data?.prize,
                        rank_type: res?.data?.rank_type
                        // description: res?.data?.description,
                        // image: res?.data?.image,
                    });
                }
            },
            (err) => {
                props.loader(false);
                console.log(err);
                props.toaster({ type: "error", message: err?.message });
            }
        );
    };

    const getProduct = async () => {
        props.loader(true);
        Api("get", "getProduct", "", router).then(
            (res) => {
                props.loader(false);
                console.log("res================>", res);
                res.data.forEach((element, i) => {
                    element.value = element._id;
                    element.label = element.name;
                    if (res.data.length === i + 1) {
                        setProductsData(res?.data);
                    }
                });
            },
            (err) => {
                props.loader(false);
                console.log(err);
                props.toaster({ type: "error", message: err?.message });
            }
        );
    };

    const createProduct = async (e) => {
        e.preventDefault();
        let d = []
        addProductsData.prize.forEach(f => {
            if (f.type === 'product') {
                delete f.point
                delete f.product
                d.push(f)
            } else {
                delete f.product
                d.push(f)
            }
        })
        const data = {
            price: addProductsData.price,
            capacity: addProductsData.capacity,
            prize: d,
            rank_type: addProductsData.rank_type
        };


        props.loader(true);
        Api("post", "createLottery", data, router).then(
            (res) => {
                props.loader(false);
                console.log("res================> careate Product :: ", res);
                if (res.status) {
                    setAddProductsData({
                        price: "",
                        capacity: "",
                        prize: [
                            {
                                type: "",
                                name: "",
                                number: "",
                                point: "",
                                person: "",
                            }
                        ],
                    });
                    router.push("/lottery");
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

    const updateProduct = async (e) => {
        e.preventDefault();

        // const data = {
        //     ...addProductsData,
        //     // userid: user?._id,
        //     // id: router?.query?.id,
        // };

        let d = []
        addProductsData.prize.forEach(f => {
            if (f.type === 'product') {
                delete f.point
                delete f.product
                d.push(f)
            } else {
                delete f.product
                d.push(f)
            }
        })
        const data = {
            price: addProductsData.price,
            capacity: addProductsData.capacity,
            prize: d,
            id: router?.query?.id,
            rank_type: addProductsData.rank_type
        };

        props.loader(true);
        Api("post", "updateLottery", data, router).then(
            (res) => {
                props.loader(false);
                console.log("res================>", res);
                if (res.status) {
                    setAddProductsData({
                        price: "",
                        capacity: "",
                        prize: [
                            {
                                type: "",
                                name: "",
                                number: "",
                                point: "",
                                person: "",
                            }
                        ],
                    });
                    router.push("/lottery");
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

    const handleImageChange = (event, slot) => {
        const file = event.target.files[0];
        const data = new FormData();
        data.append("file", file);
        props.loader(true);
        ApiFormData("post", "user/fileupload", data, router).then(
            (res) => {
                props.loader(false);
                console.log("res================>", res);
                slot.product_image = res.data.file;
                setAddProductsData({ ...addProductsData });
            },
            (err) => {
                props.loader(false);
                console.log(err);
                props.toaster({ type: "error", message: err?.message });
            }
        );
        const reader = new FileReader();
    };

    const closeIcon = (item, i) => {
        const d = varients[i].image.filter((f) => f !== item);
        setvarients(
            produce((draft) => {
                draft[i].image = d;
            })
        );
    };

    const priceSlotsCloseIcon = (item, i) => {
        let data = addProductsData.prize;
        if (i > -1) {
            data.splice(i, 1);
        }
        setAddProductsData({ ...addProductsData, prize: data });
    };

    return (
        <section className="w-full h-full  bg-transparent md:pt-5 pt-5 pb-5 pl-5 pr-5">
            <div className="md:pt-[0px] pt-[0px] h-full overflow-scroll no-scrollbar">
                <p className="text-custom-black font-bold md:text-[32px] text-2xl md:pb-0 pb-5">Add Lottery</p>

                <form className="pb-14" onSubmit={router?.query?.id ? updateProduct : createProduct}>
                    <div className=" md:pb-10 bg-transparent h-full w-full md:mt-5">
                        <div className="md:px-10 px-5 pb-5 bg-white h-full w-full boxShadow">
                            <div className='w-full grid md:grid-cols-2 grid-cols-1 gap-2'>
                                <div className="pt-5">
                                    <p className="text-custom-darkGray text-base font-normal pb-1">Price</p>
                                    <div className="relative">
                                        <input className="bg-transparent w-full md:h-[46px] h-[40px] pl-12 pr-5 border border-custom-newGray rounded-[10px] outline-none text-custom-darkGrayColor text-base font-light"
                                            type="number"
                                            placeholder="Price"
                                            value={addProductsData.price}
                                            onChange={(e) => {
                                                setAddProductsData({
                                                    ...addProductsData,
                                                    price: e.target.value,
                                                });
                                            }}
                                            required
                                        />
                                        <img className="w-[18px] h-[18px] absolute md:top-[13px] top-[10px] left-5" src="/box-add.png" />
                                    </div>
                                </div>

                                <div className="pt-5">
                                    <p className="text-custom-darkGray text-base font-normal pb-1">Capacity</p>
                                    <div className="relative">
                                        <input className="bg-transparent w-full md:h-[46px] h-[40px] pl-12 pr-5 border border-custom-newGray rounded-[10px] outline-none text-custom-darkGrayColor text-base font-light"
                                            type="number"
                                            placeholder="Capacity"
                                            value={addProductsData.capacity}
                                            onChange={(e) => {
                                                setAddProductsData({
                                                    ...addProductsData,
                                                    capacity: e.target.value,
                                                });
                                            }}
                                            required
                                        />
                                        <img className="w-[18px] h-[18px] absolute md:top-[13px] top-[10px] left-5" src="/box-add.png" />
                                    </div>
                                </div>
                            </div>

                            <div className="pt-5">
                                <p className="text-custom-gray text-base font-normal pb-1">Rank Type</p>
                                <div className="relative px-3 w-full  bg-transparent border border-custom-newGray rounded-[5px]">
                                    <select
                                        value={addProductsData.rank_type}
                                        onChange={(e) => {
                                            setAddProductsData({
                                                ...addProductsData,
                                                rank_type: e.target.value,
                                            });
                                        }}
                                        required
                                        className="bg-transparent w-full md:h-[46px] h-[40px]  outline-none text-custom-darkGrayColor text-base font-light"
                                        placeholder="Rank Type">
                                        <option value={""} className="p-5">Rank Type</option>
                                        <option value="Bronze" className="p-5">Bronze</option>
                                        <option value="Silver" className="p-5">Silver</option>
                                        <option value="Gold" className="p-5">Gold</option>
                                        <option value="Platinam" className="p-5">Platinam</option>
                                        <option value="Diamond" className="p-5">Diamond</option>
                                    </select>
                                </div>
                            </div>

                            <div className="pt-5">
                                <p className="text-custom-darkGray text-base font-normal pb-1">Prize</p>
                                <div className="w-full bg-transparent border border-custom-newGrayColor p-5 rounded-[10px]">
                                    <div className="grid md:grid-cols-4 grid-cols-1 w-full gap-5">
                                        {addProductsData?.prize?.map((slot, d) => (<div key={d} className="border border-custom-newGrayColors rounded p-5 w-full">
                                            <div className="flex justify-between items-center w-full">
                                                <p className="text-xl font-medium text-custom-gray">Prize {d + 1}</p>
                                                <IoIosClose className="w-[30px] h-[30px] text-custom-darkGrayColors"
                                                    onClick={() => {
                                                        priceSlotsCloseIcon(slot, d);
                                                    }} />
                                            </div>

                                            <div className="pt-5">
                                                <p className="text-custom-gray text-base font-normal pb-1">Type</p>
                                                <div className="relative px-3 w-full bg-transparent border border-custom-newGray rounded-[5px]">
                                                    <select
                                                        value={slot.type}
                                                        onChange={(newValue) => {
                                                            console.log(newValue)
                                                            slot.type = newValue.target.value;
                                                            console.log(slot.type)
                                                            setAddProductsData({ ...addProductsData });
                                                        }}
                                                        required
                                                        className="bg-transparent w-full h-[33px]  outline-none text-custom-darkGrayColor text-base font-light"
                                                        placeholder="Type">
                                                        <option value={""} className="p-5">Type</option>
                                                        <option value="point" className="p-5">Ticket</option>
                                                        <option value="product" className="p-5">Product</option>
                                                    </select>
                                                </div>
                                            </div>

                                            {/* {slot.type === 'product' && <div className="pt-5">
                                                <p className="text-custom-darkGray text-base font-normal pb-1">Product</p>
                                                <div className="relative px-2 w-full bg-transparent border border-custom-newGray rounded-[5px]">
                                                    <select value={slot.product}
                                                        onChange={(newValue) => {
                                                            slot.product = newValue.target.value;
                                                            setAddProductsData({ ...addProductsData });
                                                        }}
                                                        required
                                                        className="bg-transparent w-full h-[33px] outline-none text-custom-darkGrayColor text-base font-light"
                                                        placeholder="Category">
                                                        <option value={""} className="p-5">Product</option>
                                                        {productsData?.map((item, i) => (
                                                            <option key={i} value={item._id} className="p-5">{item.name}</option>
                                                        ))}
                                                    </select>
                                                </div>
                                            </div>} */}

                                            {slot.type === 'point' && <div className="pt-5">
                                                <p className="text-custom-gray text-base font-normal pb-1">Ticket</p>
                                                <input className="bg-transparent w-full h-[33px] px-2 outline-none text-custom-darkGrayColor text-base font-light border border-custom-newGray rounded-[5px]"
                                                    placeholder='Ticket'
                                                    type="number"
                                                    value={slot.point}
                                                    onChange={(e) => {
                                                        slot.point = e.target.value;
                                                        setAddProductsData({ ...addProductsData });
                                                    }}
                                                    required
                                                />
                                            </div>}

                                            {slot.type === 'product' && <div className="pt-5">
                                                <p className="text-custom-gray text-base font-normal pb-1">Product Name</p>
                                                <input className="bg-transparent w-full h-[33px] px-2 outline-none text-custom-darkGrayColor text-base font-light border border-custom-newGray rounded-[5px]"
                                                    placeholder='Product name'
                                                    type="text"
                                                    value={slot.product_name}
                                                    onChange={(e) => {
                                                        slot.product_name = e.target.value;
                                                        setAddProductsData({ ...addProductsData });
                                                    }}
                                                    required
                                                />
                                            </div>}

                                            {slot.type === 'product' && <div className="pt-5">
                                                <p className="text-custom-gray text-base font-normal pb-1">Product Image</p>
                                                <input className="bg-transparent w-full h-[33px] px-2 outline-none text-custom-darkGrayColor text-base font-light border border-custom-newGray rounded-[5px]"
                                                    placeholder='Ticket'
                                                    type="file"
                                                    onChange={(e) => {
                                                        handleImageChange(e, slot)
                                                    }}
                                                    // value={slot.product_image}
                                                    required={!slot.product_image}
                                                />
                                            </div>}

                                            {slot.product_image && slot.type === 'product' && <img className="md:w-20 w-[85px] h-20 object-contain" src={slot.product_image} />}


                                            <div className="pt-5">
                                                <p className="text-custom-gray text-base font-normal pb-1">Prize Number</p>
                                                <input className="bg-transparent w-full h-[33px] px-2 outline-none text-custom-darkGrayColor text-base font-light border border-custom-newGray rounded-[5px]"
                                                    placeholder='Number'
                                                    type="text"
                                                    value={slot.prizeNumber}
                                                    onChange={(e) => {
                                                        slot.prizeNumber = e.target.value;
                                                        setAddProductsData({ ...addProductsData });
                                                    }}
                                                    required
                                                />
                                            </div>

                                            <div className="pt-5">
                                                <p className="text-custom-gray text-base font-normal pb-1">Person</p>
                                                <input className="bg-transparent w-full h-[33px] px-2 outline-none text-custom-darkGrayColor text-base font-light border border-custom-newGray rounded-[5px]"
                                                    placeholder='Person'
                                                    type="number"
                                                    value={slot.person}
                                                    onChange={(e) => {
                                                        slot.person = e.target.value;
                                                        setAddProductsData({ ...addProductsData });
                                                    }}
                                                    required
                                                />
                                            </div>



                                        </div>))}
                                    </div>
                                    <div className="flex md:flex-row flex-col justify-end items-end w-full pt-5 md:gap-0 gap-5">
                                        <div className="relative flex justify-center items-center md:w-auto w-full"
                                            onClick={() => {
                                                setAddProductsData({
                                                    ...addProductsData,
                                                    prize: [
                                                        ...addProductsData.prize,
                                                        {
                                                            type: "",
                                                            product: "",
                                                            prizeNumber: "",
                                                            point: "",
                                                            person: "",
                                                        },
                                                    ],
                                                });
                                            }}
                                        >

                                            <button type="button" className="bg-custom-darkpurple md:pr-8 md:h-[50px] h-[40px] md:w-[188px] w-full rounded-[5px] md:text-xl text-base text-white font-normal">Add more</button>
                                            <img className="md:w-[8px] w-[7px] md:h-[17px] h-[15px] absolute md:top-[18px] top-[13px] md:right-8 right-4 object-contain" src="/nextImg.png" />
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="flex md:flex-row flex-col justify-between items-center w-full pt-20 md:gap-0 gap-5">
                                <div className="relative flex justify-center items-center md:w-auto w-full"></div>
                                <div className="relative flex justify-center items-center md:w-auto w-full">
                                    <button className="bg-custom-darkpurple md:pr-8 md:h-[50px] h-[40px] md:w-[188px] w-full rounded-[5px] md:text-xl text-base text-white font-normal" type="submit">
                                        {router?.query?.id ? "Update" : "Submit"}
                                    </button>
                                    <img className="md:w-[8px] w-[7px] md:h-[17px] h-[15px] absolute md:top-[18px] top-[13px] md:right-8 right-4 object-contain" src="/nextImg.png" />
                                </div>
                            </div>
                        </div>
                    </div>
                </form>
            </div>
        </section>
    )
}

export default isAuth(AddLottery);
