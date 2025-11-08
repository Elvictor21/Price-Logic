import { getProductById, getSimilarProducts } from '@/lib'
import { formatNumber } from '@/lib/utlis'
import { Product } from '@/types'
import Image from 'next/image'
import Link from 'next/link'
import { redirect } from 'next/navigation'
import React from 'react'

import comment from "../../../public/assets/icons/red-heart.svg";
import star from "../../../public/assets/icons/star.svg";
import PriceInfoCard from '@/components/PriceInfoCard'
import ProductCard from '@/components/ProductCard'
import Modal from '@/components/Modal'

    type Props = {
  params: Promise<{ id: string }>
}

const ProductDetails = async ({ params }: Props) => {
  const { id } = await params

  const product: Product = await getProductById(id)
  if (!product) redirect('/')
 
   const similarProducts=await getSimilarProducts(id) 
    return (
    <div className='product-container'>
      <div className='flex gap-28 xl:flex-row flex-col'>
        <div className='product-image'>
           <Image
           src={product.image}
           alt={product.title}
           height={580}
           width={400}
           className='mx-auto'
           /> 
        </div>
        <div className='flex-1 flex flex-col'>
             <div className='flex justify-between items-start gap-5 flex-wrap pb-6'>
             <div className='flex flex-col gap-3'>
                <p className='text-[28px] text-secondary font-semibold'>
                    {product.title}
                </p>

                <Link href={product.url} target="_blank" className="text-base text-gray-600">
                    Visit Product
                </Link>

             </div>
             <div className='flex items-center gap-3'>
                <div className='product-heart'>
                    <Image 
                    src="/assets/icons/red-heart.svg"
                    alt='heart'
                    width={20}
                    height={20}/>

                    <p className='text-base font-semibold text-[#D46F77]'>
                        {product.reviewsCount}
                    </p>
                </div>
                <div className='p-2 bg-white-200 rounded-10'>
                    <Image
                    src="/assets/icons/bookmark.svg"
                    alt='bookmark'
                    width={20}
                    height={20}/>
                    
                </div>
                <div className='p-2 bg-white-200 rounded-10'>
                    <Image
                    src="/assets/icons/share.svg"
                    alt='share'
                    width={20}
                    height={20}/>
                    
                </div>
             </div>
             </div>
            
             <div className='product-info'>
                <div className="flex flex-col gap-2">
                    <p className='text-[34px] text-secondary font-bold'>
                        {product.currency}{formatNumber(product.currentPrice)}
                    </p>
                     <p className='text-[21px] text-blue-800 opacity-50 line-through'>
                        {product.currency}{formatNumber(product.originalPrice)}
                    </p>
                </div>
                <div className='flex flex-col gap-4'>
                    <div className='flex gap-3'>
                        <div className='product-stars'>
                            <Image
                            src={star}
                            alt='star'
                            width={16}
                            height={16}
                            />
                            <p className='text-sm text-primary-orange font-semibold'>
                                {product.stars || '25'}

                            </p>
                        </div>
                        <div className='product-reviews'>
                            <Image
                            src={comment}
                            alt="comment"
                            width={16}
                            height={16}
                            />
                            <p className='text-sm text-gray-600 font-semibold'>
                                {product.reviewsCount} Reviews
                            </p>
                        </div>
                    </div>
                    <p className='text-sm text-white opacity-50'>
                        <span className='text-green-600 font-semibold'>93%</span> of
                        buyer have recommended this.
                    </p>
                </div>
             </div>

             <div className='my-7 flex flex-col gap-5'>
                <div className='flex gap-5 flex-wrap'>
                 <PriceInfoCard
                 title="current Price"
                 iconSrc="/assets/icons/price-tag.svg"
                 value={`${product.currency }${formatNumber(product.currentPrice)}`}
               
                 />
                  <PriceInfoCard
                 title="Average Price"
                 iconSrc="/assets/icons/chart.svg"
                 value={`${product.currency }${formatNumber(product.averagePrice)}`}
                 
                 />
                  <PriceInfoCard
                 title="Hightest Price"
                 iconSrc="/assets/icons/arrow-up.svg"
                 value={`${product.currency }${formatNumber(product.highestPrice)}`}
                 
                 />
                  <PriceInfoCard
                 title="Lowest Price"
                 iconSrc="/assets/icons/arrow-down.svg"
                 value={`${product.currency }${formatNumber(product.lowestPrice)}`}
                 
                 />
                </div>
             </div>

              <Modal productId={id}/>

        </div>
      </div>
      
      <div className='flex flex-col gap-16 ' >
        <div className='flex flex-col gap-5'>
          <h3 className='text-2xl text-secondary font-semibold'>
            Product Description
            </h3>  
               
               <div className='flex flex-col gap-4 text-gray-400 text-sm'>
                {product?.description?.split('\n')}
               </div>
        </div>
             <button className='btn w-fit mx-auto flex items-center'>
                <Image
                src="/assets/icons/bag.svg"
                alt="check"
                width={22}
                height={22}
                />
                <Link href="/" className='text-base text-gray-600'>
                Buy Now
                </Link>
             </button>
      </div>

             {similarProducts && similarProducts?.length>0 && (
                <div className="py-14 flex flex-col gap-2 w-full">
                    <p className='section-text'>Similar Product</p>
                    <div className='flex flex-wrap gap-10 mt-7 w-full'>
                     {similarProducts.map((product)=>(
                        <ProductCard key={product._id} product={product}/>
                     ))}
                    </div>

                </div>
             )}
        </div>
  )
}

export default ProductDetails