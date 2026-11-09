"use client"
import { useState } from "react"
import { MyContext } from "./ThemeProvider"


export const ThemeProvider = ({ children }) => {
    const [isopenAddressBox, setIsopenAddressBox] = useState(false);

    const isOpenAddresspanel = () => {
        setIsopenAddressBox(!isopenAddressBox)
    }

    const values = {
        setIsopenAddressBox,
        isopenAddressBox,
        isOpenAddresspanel
    };

    return (
        <MyContext.Provider value={values}>
            {children}
        </MyContext.Provider>
    )
}

