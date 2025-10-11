import React from "react";
import Carousel from "react-multi-carousel";
import { responsive } from "../../../utils/section.constants";
import Card from "../../Card/Card";
import SectionsHeading from "../SectionsHeading/SectionsHeading";
import "./Categories.css";



const Categories = ({title,data}) => {
  return (
    <>
      <SectionsHeading title={title} />
      <Carousel
        responsive={responsive}
        autoPlay={false}
        swipeable={true}
        draggable={false}
        showDots={false}
        infinite={false}
        partialVisible={false}
        itemClass={"react-slider-custom-item"}
        className="px-8"
      >
        {data &&
          data.map((j, index) => {
            return (
              <Card
                title={j.title}
                imagePath={j.imagePath}
                key={j.title + index}
                description={j?.description}
                actionArrow={true}
              />
            );
          })}
      </Carousel>
    </>
  );
};

export default Categories;
