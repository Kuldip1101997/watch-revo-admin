import { Api, ApiFormData } from "@/services/service";
import React, { useState, useEffect, useRef } from "react";
import { useRouter } from "next/router";
import { FiEdit } from "react-icons/fi";
import { IoCloseCircleOutline } from "react-icons/io5";
import Swal from "sweetalert2";
import { MdOutlineFileUpload } from "react-icons/md";
import isAuth from "@/components/isAuth";

function Categories(props) {
  const router = useRouter();
  const [data, setData] = useState({
    name: "",
    // image: "",
  });
  const [loadTypeData, setloadTypeData] = useState([]);
  const [productPopup, setProductPopup] = useState(false);
  const [deleteid, setdeleteid] = useState(null);
  const [editid, seteditid] = useState("");
  const f = useRef(null);

  const [addAttribute, setAddAttribute] = useState([]);
  const [attribute, setAttribute] = useState("");
  const [editAttributeId, setEditAttributeId] = useState("");
  const [mainFilterData, setMainFilterData] = useState([]);

  useEffect(() => {
    getCategory();
  }, []);

  const getCategory = async () => {
    props.loader(true);
    Api("get", "getCategory", "", router).then(
      (res) => {
        props.loader(false);
        console.log("res================> form data :: ", res);
        setloadTypeData(res.data);
        setMainFilterData(res.data);
      },
      (err) => {
        props.loader(false);
        console.log(err);
        props.toaster({ type: "error", message: err?.message });
      }
    );
  };

  const submit = (e) => {
    e.preventDefault();
    let method = "post";
    let url = "createCategory";
    // data.attributes = addAttribute;
    if (editid) {
      data.id = data._id;
      url = `updateCategory`;
      method = "post";
    }

    Api(method, url, data, router).then(
      (res) => {
        console.log("Post truck type", res);
        setData({
          name: "",
          // image: "",
        });
        getCategory();
        seteditid("");
        setAddAttribute([])
      },
      (err) => {
        console.log(err);
        props.loader(false);
        props.toaster({ type: "error", message: err?.message });
      }
    );
  };

  const deleteCategory = (_id) => {
    Swal.fire({
      title: "Are you sure?",
      text: "You want to proceed with the deletion?",
      icon: "warning",
      showCancelButton: true,
      cancelButtonColor: "#d33",
      confirmButtonText: "Delete",
    }).then(function (result) {
      console.log(result);
      if (result.isConfirmed) {
        const data = {
          _id,
        };

        props.loader(true);
        Api("delete", `deleteCategory/${_id}`, data, router).then(
          (res) => {
            console.log("res================>", res.data?.meaasge);
            props.loader(false);

            getCategory();
            setProductPopup(false);
            setdeleteid(null);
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

  const handleImageChange = (event) => {
    const file = event.target.files[0];
    const datas = new FormData();
    datas.append("file", file);
    props.loader(true);
    ApiFormData("post", "/user/fileupload", datas, router).then(
      (res) => {
        props.loader(false);
        console.log("res================>", res);
        if (res.status) {
          setData({ ...data, image: res.data.file });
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

  return (
    <section className=" w-full h-full bg-transparent md:pt-5 pt-5 pb-5 pl-5 pr-5">
      <p className=" font-bold  text-black md:text-[32px] text-2xl">Add Categories</p>

      <section className="h-full w-full overflow-scroll no-scrollbar md:mt-0 mt-5 md:pb-32 pb-28">
        <form className="bg-white border md:my-5 border-custom-lightsGrayColor rounded-[10px] md:p-10 p-5" onSubmit={submit}>
          <div className="md:flex flex-col justify-center items-center">
            <div className="flex flex-col justify-start items-start md:w-auto w-full">
              <p className="text-custom-lightGrayInputName text-sm font-semibold pb-2">Add Categories</p>
              <input className="bg-custom-lightGrayInputBg border border-custom-offWhite outline-none md:h-[50px] h-[40px] md:w-[500px] w-full rounded-[5px] px-5 text-sm font-normal text-black"
                type="text"
                placeholder="Name of Category"
                value={data.name}
                onChange={(e) => {
                  setData({ ...data, name: e.target.value });
                }}
                required
              />
            </div>
            {/* <div className="mt-5 relative">
              <div className="flex flex-col justify-start items-start">
                <p className="text-custom-lightGrayInputName text-sm font-semibold pb-2">
                  Upload image
                </p>
                <div className="bg-custom-lightGrayInputBg  border border-custom-offWhite md:h-[50px] h-[40px] md:w-[500px] w-full rounded-[5px] px-5 text-sm font-normal text-black flex justify-start items-center">
                  <input
                    type="text"
                    className="bg-custom-lightGrayInputBg outline-none md:w-[90%] w-[85%]"
                    value={data?.image}
                    onChange={(e) => {
                      setData({ ...data, image: e.target.value });
                    }}
                    required
                  />
                </div>
              </div>

              <div className="absolute top-[36px] md:right-[10px]  right-[10px]">
                <MdOutlineFileUpload
                  className="text-black h-8 w-8 cursor-pointer"
                  onClick={() => {
                    f.current.click();
                  }}
                />
                <input
                  type="file"
                  ref={f}
                  className="hidden"
                  onChange={handleImageChange}
                />
              </div>
            </div> */}
          </div>

          <div className="flex justify-center items-center pt-5">
            <button className="md:h-[40px] h-[40px] md:w-[274px] w-full bg-custom-darkpurple rounded-[10px] md:text-lg text-base text-white" type="submit">Add Now</button>
          </div>
        </form>

        <div className="bg-white border border-custom-lightsGrayColor rounded-[10px] p-5 md:mt-0 mt-5">
          <input className="bg-custom-lightGrayInputBg text-custom-black border border-custom-lightGrayColor outline-none h-[40px] md:w-[435px] w-full px-5 rounded-[10px] text-custom-darkBlack font-semibold	text-base"
            type="text"
            placeholder="Search categories name"
            onChange={(text) => {
              const d = mainFilterData.filter((f) => f.name.toLowerCase().includes(text?.target.value.toLowerCase()))
              setloadTypeData(d)
            }}
          />
        </div>

        {loadTypeData.map((item, i) => (<div key={i} className="bg-white border border-custom-lightsGrayColor rounded-[10px] p-5 mt-5">
          <div className="flex justify-between items-center w-full">
            <div className="flex justify-start items-center">
              <input className="md:h-[30px] h-[15px] md:w-[30px] w-[15px]" type="checkbox" />
              <p className={`text-base text-black font-semibold pl-5`}>{item?.name}</p>
            </div>
            <div className="flex justify-center items-center">
              <FiEdit className={`md:h-[30px] h-[20px] md:w-[30px] w-[20px] text-custom-darkGray mr-[20px] cursor-pointer`}
                onClick={() => {
                  seteditid(item._id), setData(item);
                  setAddAttribute(item.attributes)
                }}
              />
              <IoCloseCircleOutline className={`md:h-[30px] h-[20px] md:w-[30px] w-[20px] text-custom-darkGray cursor-pointer`}
                onClick={() => {
                  deleteCategory(item?._id);
                }}
              />
            </div>
          </div>
        </div>
        ))}
      </section>
    </section>
  );
}

export default isAuth(Categories);
