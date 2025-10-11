import React from 'react'
import NewArrivals from './NewArrivals/NewArrivals'
import contents from '../../data/contents.json'
import Categories from './Categories/Categories'

const Sections = () => {
  return (
    <>
    <NewArrivals title={contents.pages.shop.sections[0].title} data={contents.pages.shop.sections[0].data} />
    <Categories title={contents.pages.shop.sections[1].title} data={contents.pages.shop.sections[1].data} />
    <Categories title={contents.pages.shop.sections[2].title} data={contents.pages.shop.sections[2].data} />
    </>
  )
}

export default Sections