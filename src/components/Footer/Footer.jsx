import FbIcon from "../common/FBIcon";
import InstaIcon from "../common/InstaIcon";

const Footer = ({ data }) => {
  return (
    <div className="bg-black text-white py-8">
      <div className="flex justify-around ">
        {data?.items &&
          data.items?.map((item, index) => {
            return (
              <div className="flex flex-col">
                <p className="text-[16px] pb-[10px]">{item?.title}</p>
                {item?.list &&
                  item?.list?.map((listItem, index) => {
                    return (
                      <a
                        className="text-[12px] py-2"
                        href={listItem?.path}
                      >
                        {listItem?.label}
                      </a>
                    );
                  })}
                  {item?.description && <p className="text-[12px] py-2">{item?.description}</p>}
              </div>
            );
          })}
      </div>
      <div className="flex gap-2 items-center justify-center py-4">
        <a href="/fb"><FbIcon /></a>
        <a href="/insta"><InstaIcon /></a>
        
      </div>
      <p className="text-lg text-white text-center content-center">
        {data.copyright}
      </p>
    </div>
  );
};

export default Footer;
