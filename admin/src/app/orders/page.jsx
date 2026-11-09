import { Pagination } from '@mui/material'
import React from 'react'
import { OrderRow } from './OrderRow'
import { Search } from '@/components/Search'

export default function Orders() {
    return (
        <section className="w-full min-h-screen bg-gray-100">
            <div className="w-full flex items-start">

                <main className="flex-1 min-w-0 p-5">

                    <div className="w-full bg-white shadow-md rounded-md p-5">

                        <div className="flex items-center justify-between gap-4 flex-wrap">
                            <div>
                                <h1 className="text-[20px] font-semibold text-gray-700">
                                    Orders
                                </h1>

                                <p className="text-gray-500 text-sm">
                                    There is{' '}
                                    <span className="text-primary font-bold">
                                        5
                                    </span>{' '}
                                    orders
                                </p>
                            </div>

                            <div className="w-[300px] max-w-full">
                                <Search
                                    placeholder="Search Orders..."
                                    width="100%"
                                />
                            </div>
                        </div>

                        <div className="w-full mt-5 overflow-hidden">

                            <table className="w-full table-fixed border-collapse">

                                <colgroup>
                                    <col style={{ width: '4%' }} />
                                    <col style={{ width: '8%' }} />
                                    <col style={{ width: '16%' }} />
                                    <col style={{ width: '12%' }} />
                                    <col style={{ width: '10%' }} />
                                    <col style={{ width: '14%' }} />
                                    <col style={{ width: '6%' }} />
                                    <col style={{ width: '8%' }} />
                                    <col style={{ width: '10%' }} />
                                    <col style={{ width: '6%' }} />
                                    <col style={{ width: '6%' }} />
                                </colgroup>

                                <thead className="bg-gray-100">
                                    <tr>
                                        {[
                                            '',
                                            'Order ID',
                                            'Customer',
                                            'Payment ID',
                                            'Phone',
                                            'Address',
                                            'Pin',
                                            'Amount',
                                            'User ID',
                                            'Status',
                                            'Date'
                                        ].map((heading, index) => (
                                            <th
                                                key={index}
                                                className="text-[11px] sm:text-xs text-gray-700 font-semibold px-1 sm:px-2 py-3 text-left border-b whitespace-nowrap"
                                            >
                                                {heading}
                                            </th>
                                        ))}
                                    </tr>
                                </thead>

                                <tbody>
                                    <OrderRow />
                                    <OrderRow />
                                    <OrderRow />
                                    <OrderRow />
                                    <OrderRow />
                                    <OrderRow />
                                    <OrderRow />
                                    <OrderRow />
                                    <OrderRow />
                                    <OrderRow />
                                </tbody>

                            </table>
                        </div>

                        <div className="flex items-center justify-center py-8">
                            <Pagination
                                count={10}
                                showFirstButton
                                showLastButton
                                size="small"
                            />
                        </div>
                    </div>
                </main>
            </div>
        </section>
    )
}
