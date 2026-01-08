import { useMemo } from 'react'
import FilterIcon from '../../components/common/FilterIcon'
import content from '../../data/contents.json'
import Categories from '../../components/Filters/Categories'
import PriceFilter from '../../components/Filters/PriceFilter'

const categories = content?.categories

const ProductsListPage = ({ categoryType }) => {

  const categoryContent = useMemo(() => {
    return categories?.find((category) => category?.code === categoryType)
  }, [categoryType])

  return (
    <>
      <div className='flex'>
        {/* // Categories part  // */}
        <div className=' w-[20%] p-[20px] border rounded-lg m-[20px]'>
          <div className='flex justify-between'>
            <p className='text-[16px] text-gray-600'>Filters</p>
            <FilterIcon />
          </div>
          <div>
            <p className='text-[16px] text-black mt-5 mb-3'>Categories</p>
            <Categories types={categoryContent?.types} />
            <hr></hr>
          </div>
          <div>
            <PriceFilter />
          </div>
        </div>
        {/* products */}
        <div className='p-[15px]'>
          <p className='text-16px text-black text-lg'>{categoryContent?.description}</p>

        </div>


      </div>
    </>
  )
}

export default ProductsListPage