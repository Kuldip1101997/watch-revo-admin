import React, { useState, useRef, useEffect, useMemo } from 'react'
import { MdOutlineFileUpload } from "react-icons/md";
import { useRouter } from "next/router";
import { Api, ApiFormData } from '@/services/service';
import isAuth from '@/components/isAuth';
// import Table from '@/components/table'
import { FiEdit } from "react-icons/fi";
import { RiDeleteBinLine } from "react-icons/ri";
import Swal from "sweetalert2";
import Table from '@/components/normalTable';

function Settings(props) {
    const router = useRouter();
    const f = useRef(null);
    const [carouselImg, setCarouselImg] = useState([]);
    const [carouselImgData, setCarouselImgData] = useState({
        img: "",
        link: "",
    });
    const [openLink, setOpenLink] = useState([]);

    useEffect(() => {
        getsetting()
    }, [])

    const getsetting = async () => {
        props.loader(true);
        Api("get", 'getSetting', '', router).then(
            (res) => {
                props.loader(false);
                console.log("res================>", res);
                if (res?.status) {
                    setOpenLink(res?.data)
                    // props.toaster({ type: "success", message: res?.message });
                } else {
                    props.loader(false);
                    console.log(res?.data?.message);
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

    const handleImageChange = (event) => {
        const file = event.target.files[0];
        const data = new FormData()
        data.append('file', file)
        props.loader(true);
        ApiFormData("post", "/user/fileupload", data, router).then(
            (res) => {
                props.loader(false);
                console.log("res================>", res);
                if (res.status) {
                    setCarouselImgData({ ...carouselImgData, img: res.data.file, })
                    props.toaster({ type: "success", message: res.data.message });
                }
            },
            (err) => {
                props.loader(false);
                console.log(err);
                props.toaster({ type: "error", message: err?.message });
            }
        );
        const reader = new FileReader();
    };

    const submit = (e) => {
        e.preventDefault();
        props.loader(true);
        let data = {
            ...carouselImgData,
        };
        props.loader(true);
        Api("post", `createSetting`, data, router).then(
            (res) => {
                console.log("res================>", res);
                props.loader(false);

                if (res?.success) {
                    setCarouselImgData({
                        img: "",
                        link: "",
                    })
                    getsetting();
                    props.toaster({ type: "success", message: res?.message });
                } else {
                    props.loader(false);
                    console.log(res?.data?.message);
                    props.toaster({ type: "error", message: res?.data?.message });
                }
            },
            (err) => {
                props.loader(false);
                console.log(err);
                props.toaster({ type: "error", message: err?.data?.message });
                props.toaster({ type: "error", message: err?.message });
            }
        );
    };

    const updateSetting = (e) => {
        e.preventDefault();
        props.loader(true);
        let data = {
            ...carouselImgData,
            id: carouselImgData._id
        };

        console.log(data);
        props.loader(true);
        Api("post", `updateSetting`, data, router).then(
            (res) => {
                console.log("res================>", res);
                props.loader(false);

                if (res?.status) {
                    setCarouselImgData({
                        img: "",
                        link: "",
                    })
                    getsetting();
                    props.toaster({ type: "success", message: res?.message });
                } else {
                    props.loader(false);
                    console.log(res?.data?.message);
                    props.toaster({ type: "error", message: res?.data?.message });
                }
            },
            (err) => {
                props.loader(false);
                console.log(err);
                props.toaster({ type: "error", message: err?.data?.message });
                props.toaster({ type: "error", message: err?.message });
            }
        );
    };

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
                    Api("delete", `deleteAllSetting/${_id}`, data, router).then(
                        (res) => {
                            console.log("res================>", res.data?.meaasge);
                            props.loader(false);

                            if (res?.status) {
                                getsetting()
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

    const image = ({ value, row }) => {
        console.log(row.original)
        return (
            <div className="p-4 flex items-center justify-center">
                {row?.original?.img && <img className='h-[76px] w-[76px] object-contain rounded-[10px]' src={row?.original?.img} />}
            </div>
        );
    };

    const link = ({ value, row }) => {
        console.log(row.original)
        return (
            <div className="p-4 flex flex-col items-center justify-center">
                <a className="text-black text-base font-normal text-wrap w-96 text-center" href={row.original.link} target='_black'>{row.original.link}</a>
            </div>
        );
    };

    const actionHandler = ({ value, row }) => {
        return (
            <div className='flex justify-center items-center w-full'>
                <div className="bg-custom-offWhiteColor flex items-center  justify-evenly  border border-custom-offWhite rounded-[10px] md:w-[70%] w-full md:mr-[0px] mr-[10px]">
                    <div className="py-[10px] w-[50%] items-center flex justify-center cursor-pointer md:mx-0 mx-5" onClick={() => { setCarouselImgData(row.original) }}>
                        {/* updateSetting(row.original._id); */}
                        <FiEdit className="text-[22px]" />
                    </div>
                    <div className="py-[10px] border-l-[1px] border-custom-offWhite w-[50%] items-center flex justify-center md:mr-0 mr-5 md:pl-0 pl-5">
                        <RiDeleteBinLine className="text-[red] text-[24px] cursor-pointer" onClick={() => deleteProduct(row.original._id)} />
                    </div>
                </div>
            </div>
        );
    };

    const columns = useMemo(
        () => [
            {
                Header: "Image",
                accessor: "username",
                Cell: image,
            },
            {
                Header: "Link",
                accessor: "link",
                Cell: link,
            },
            {
                Header: "Action",
                Cell: actionHandler,
            },
        ],
        []
    );

    return (
        <section className=" w-full h-full bg-transparent md:pt-5 pt-5 pb-5 pl-5 pr-5">
            <p className="text-custom-black font-bold  md:text-[32px] text-2xl">Carousel</p>

            <section className='px-5 pt-5 md:pb-32 pb-28 bg-white h-full rounded-[12px] overflow-scroll md:mt-5 mt-5'>
                <form className="w-full" onSubmit={carouselImgData?._id ? updateSetting : submit}>
                    <div className="relative w-full">
                        <div className="w-full">
                            <p className="text-custom-gray text-lg font-semibold">Carousel Images</p>
                            <div className="border rounded-md p-2 w-full bg-custom-light flex justify-start items-center">
                                <input
                                    className="outline-none bg-custom-light md:w-[90%] w-[85%]"
                                    type="text"
                                    placeholder="Carousel Images"
                                    value={carouselImgData.img}
                                    onChange={(e) => {
                                        setCarouselImgData({
                                            ...carouselImgData,
                                            img: e.target.value,
                                        });
                                    }}
                                    required
                                />
                            </div>
                        </div>

                        <div className="absolute top-[32px] md:right-[10px]  right-[10px]">
                            <MdOutlineFileUpload className="text-black h-8 w-8"
                                onClick={() => {
                                    f.current.click();
                                }} />
                            <input type="file"
                                ref={f}
                                className="hidden"
                                onChange={handleImageChange}
                            />
                        </div>
                    </div>

                    <div className="w-full mt-5">
                        <p className="text-custom-gray text-lg font-semibold">Photo Link</p>
                        <div className="border rounded-md p-2 w-full bg-custom-light flex justify-start items-center">
                            <input
                                className="outline-none bg-custom-light md:w-[90%] w-[85%]"
                                type="text"
                                placeholder="Photo Link"
                                value={carouselImgData.link}
                                onChange={(e) => {
                                    setCarouselImgData({
                                        ...carouselImgData,
                                        link: e.target.value,
                                    });
                                }}
                                required
                            />
                        </div>
                    </div>

                    <div className="flex justify-between mt-5 gap-5">
                        <button type="submit" className="text-white bg-custom-darkpurple rounded-[10px]  text-md py-21 w-36 h-10">{carouselImgData?._id ? "Update" : "Submit"}</button>
                    </div>
                </form>

                <Table columns={columns} data={openLink} />

            </section>
        </section>
    )
}

export default isAuth(Settings)
