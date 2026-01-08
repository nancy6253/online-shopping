import React, { useState } from 'react'
import RangeSlider from 'react-range-slider-input';
import 'react-range-slider-input/dist/style.css';

const PriceFilter = () => {
  const [range, setRange] = useState({
    min: 10,
    max: 400
  })
  return (
    <div>
      <p className='text-[16px] text-black mt-5 mb-5'>Price</p>
      <RangeSlider min={0} max={400}
        defaultValue={[range.min, range.max]}
        onInput={(values) => setRange({
          min: values[0],
          max: values[1]
        })} />
    </div>
  )
}

export default PriceFilter