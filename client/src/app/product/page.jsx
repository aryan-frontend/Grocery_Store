import { ProductDetails } from '@/components/ProductDetails'
import { ProductRow } from '@/components/ProductRow'
import React from 'react'

export default function ProductDetailsPage() {
    return (
        <section className='py-10 bg-white'>
            <div className='container'>
                <ProductDetails />
            </div>

            <ProductRow title="Related Products"/>
        </section>
    )
}
