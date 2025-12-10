import React, { useState, useEffect } from 'react'
import { useRouter } from 'next/router';
import { Api } from '@/services/service';

function PrivacyPolicy(props) {
    const router = useRouter();
    const [privacyPolicy, setPrivacyPolicy] = useState({
        privacy: ''
    })

    useEffect(() => {
        getPrivacyPolicy()
    }, [])

    const getPrivacyPolicy = () => {
        props.loader(true);
        Api("get", "content", '', router).then(
            (res) => {
                console.log("res================>", res.data);
                props.loader(false);
                setPrivacyPolicy(res?.data?.privacy)
            },
            (err) => {
                props.loader(false);
                console.log(err);
                props.toaster({ type: "error", message: err?.data?.message });
                props.toaster({ type: "error", message: err?.message });
            }
        );

    }

    return (
        <div className='h-screen overflow-scroll bg-white'>
            <div className='text-black p-5 w-full ' dangerouslySetInnerHTML={{ __html: privacyPolicy }}></div>
        </div>

    )
}

export default PrivacyPolicy