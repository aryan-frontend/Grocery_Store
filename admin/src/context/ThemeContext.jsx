"use client"
import { useEffect, useState } from "react"
import toast, { Toaster } from "react-hot-toast";
import { MyContext } from "./ThemeProvider";
import Cookies from 'js-cookie';
import { useRouter } from "next/navigation";

export const ThemeProvider = ({ children }) => {
    const [isopenAddressBox, setIsopenAddressBox] = useState(false);
    const [isLogin, setIsLogin] = useState(false);
    const [user, setUser] = useState({
        email: "",
        name: ""
    })

    const router = useRouter();

    useEffect(() => {
        const token = Cookies.get("accessToken");

        if (token !== undefined && token !== null && token !== "") {
            Cookies.remove("actionType");
            setIsLogin(true);
            setUser({
                name: Cookies.get("userName") || "",
                email: Cookies.get("userEmail") || ""
            });
            router.push("/");
        }
    }, [isLogin]);

    const isOpenAddresspanel = () => {
        setIsopenAddressBox(!isopenAddressBox)
    }

    const alertBox = (type, msg) => {
        if (type === "success") {
            toast.success(msg);
        } else if (type === "error") {
            toast.error(msg);
        }
    };

    const values = {
        setIsopenAddressBox,
        isopenAddressBox,
        isOpenAddresspanel,
        alertBox,
        setIsLogin,
        isLogin,
        setUser,
        user
    };

    return (
        <MyContext.Provider value={values}>
            {children}
            <Toaster />
        </MyContext.Provider>
    )
}


