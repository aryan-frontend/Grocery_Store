"use client"
import { Button } from '@mui/material';
import Link from 'next/link';
import React, { Fragment, useContext, useState } from 'react'
import { IoBagCheckOutline, IoLogOutOutline } from 'react-icons/io5';
import { LiaAngleDownSolid, LiaImageSolid } from 'react-icons/lia';
import { MdOutlineCategory } from 'react-icons/md';
import { PiImagesSquare } from 'react-icons/pi';
import { RxDashboard } from "react-icons/rx";
import { TbBrandProducthunt, TbUsers } from 'react-icons/tb';
import { Collapse } from 'react-collapse';
import { fetchDataFromApi } from '@/utils/api';
import Cookies from 'js-cookie';
import { MyContext } from '@/context/ThemeProvider';
import { useRouter } from 'next/navigation';

export const Sidebar = () => {
  const [isOpenTab, setIsOpenTab] = useState(null);
  const context = useContext(MyContext);
  const router = useRouter();
  const sidebarTabs = [
    {
      name: "Dashboard",
      icon: <RxDashboard size={20} className='group-hover:text-primary' />,
      href: "/",
    },
    {
      name: "Home Slides",
      icon: <LiaImageSolid size={20} className='group-hover:text-primary' />,
      href: null,
      children: [
        {
          name: "Home Slides List",
          href: "/home-slides",
        },
        {
          name: "Add Home Slide",
          href: "/home-slides/add-home-slides",
        },
      ],
    },
    {
      name: "Category",
      icon: <MdOutlineCategory size={20} className='group-hover:text-primary' />,
      href: null,
      children: [
        {
          name: "Category List",
          href: "/category-list",
        },
        {
          name: "Add New Category",
          href: "/category-list/add-category",
        },
      ],
    },
    {
      name: "Products",
      icon: <TbBrandProducthunt size={20} className='group-hover:text-primary' />,
      href: null,
      children: [
        {
          name: "Products List",
          href: "/products-list",
        },
        {
          name: "Add New Product",
          href: "/products-list/add-product",
        },
      ],
    },
    {
      name: "Users",
      icon: <TbUsers size={20} className='group-hover:text-primary' />,
      href: "/users",
    },
    {
      name: "Orders",
      icon: <IoBagCheckOutline size={20} className='group-hover:text-primary' />,
      href: "/orders",
    },
    {
      name: "Banners",
      icon: <PiImagesSquare size={20} className='group-hover:text-primary' />,
      href: null,
      children: [
        {
          name: "Banners List",
          href: "/banners-list",
        },
        {
          name: "Add New Banner",
          href: "/banners-list/add-banner",
        },
      ],
    },
    {
      name: "Logout",
      icon: <IoLogOutOutline size={20} className='group-hover:text-primary' />,
      href: null,
    },
  ];

  const logout = () => {

    fetchDataFromApi(
      `/api/admin/logout?token=${Cookies.get('accessToken')}`,
      { withCredentials: true }
    ).then((res) => {
      if (res?.error === false) {
        context.setIsLogin(false);
        context.setUser({
          name: "",
          email: "",
        });
        Cookies.remove("accessToken");
        Cookies.remove("refreshToken");
        Cookies.remove("userName");
        Cookies.remove("userEmail");
        router.replace("/login");
      }
    })

  }
  return (
    <aside className="w-full h-screen bg-white sticky top-0 z-50">
      <div className="p-4">
        <img
          src="/logo.png"
          alt="logo"
          className="w-[200px]"
        />
      </div>
      <div className="scrolling">
        {sidebarTabs &&
          sidebarTabs?.map((item, index) => {
            return (
              <Fragment key={index}>
                {/* {
                  item?.href !== null ? (
                    <Link href={item?.href} key={index}>
                      <Button
                        className="w-full text-left! justify-start! capitalize! text-gray-800! text-[16px]! hover:bg-gray-200! px-4! py-[8px]! gap-3 group"
                      >
                        {item?.icon} {item?.name}
                        {item?.children && (
                          <LiaAngleDownSolid
                            size={15}
                            className="ml-auto"
                          />
                        )}
                      </Button>
                    </Link>
                  ) : (
                    <Button
                      className="w-full text-left! justify-start! capitalize! text-gray-800! text-[16px]! hover:bg-gray-200! px-4! py-[8px]! gap-3 group"
                      key={index} onClick={() => setIsOpenTab(isOpenTab === index ? null : index)}>
                      {item?.icon} {item?.name}
                      {item?.children && (
                        <LiaAngleDownSolid
                          size={15}
                          className={`ml-auto transition-all ${isOpenTab === index && 'rotate-180'}`}
                        />
                      )}
                    </Button>
                  )
                } */}

                {item.name === "Logout" ? (
                  <Button
                    onClick={logout}
                    className="w-full text-left! justify-start! capitalize! text-gray-800! text-[16px]! hover:bg-gray-200! px-4! py-[8px]! gap-3 group"
                  >
                    {item.icon}
                    {item.name}
                  </Button>
                ) : item.href !== null ? (
                  <Link href={item.href}>
                    <Button className="w-full text-left! justify-start! capitalize! text-gray-800! text-[16px]! hover:bg-gray-200! px-4! py-[8px]! gap-3 group">
                      {item.icon}
                      {item.name}
                    </Button>
                  </Link>
                ) : (
                  <Button
                    onClick={() =>
                      setIsOpenTab(isOpenTab === index ? null : index)
                    }
                    className="w-full text-left! justify-start! capitalize! text-gray-800! text-[16px]! hover:bg-gray-200! px-4! py-[8px]! gap-3 group"
                  >
                    {item.icon}
                    {item.name}
                    {item.children && (
                      <LiaAngleDownSolid
                        size={15}
                        className={`ml-auto transition-all ${isOpenTab === index ? 'rotate-180' : ''
                          }`}
                      />
                    )}
                  </Button>
                )}

                {
                  item?.children && (
                    <Collapse isOpened={isOpenTab === index ? true : false}>
                      <div className="dropdown w-full flex flex-col gap-3 pl-12 py-4">
                        {
                          item?.children?.map((tab, index_) => {
                            return (
                              <Link
                                href={tab?.href}
                                key={index_}
                                className="text-[14px] flex items-center gap-3 text-gray-600 hover:text-primary"
                              >
                                {tab?.name}
                              </Link>
                            );
                          })
                        }
                      </div>
                    </Collapse>
                  )
                }
              </Fragment>
            );
          })}
      </div>
    </aside>
  )
}
