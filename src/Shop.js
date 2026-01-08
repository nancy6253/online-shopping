
import Footer from './components/Footer/Footer';
import HeroSection from './components/HeroSection/HeroSection';
import Category from './components/Sections/Categories/Categories';
import NewArrivals from './components/Sections/NewArrivals/NewArrivals';
import content from './data/contents.json';

const Shop = () => {

  // const dispatch = useDispatch();



  // useEffect(()=>{
  //   //dispatch(setLoading(true));
  //   fetchCategories().then(res=>{
  //     dispatch(loadCategories(res));
  //   }).catch(err=>{

  //   }).finally(()=>{
  //     dispatch(setLoading(false));
  //   })
  // },[dispatch]);

  return (
    <>
      <HeroSection />
      <NewArrivals title={content?.newArrivals?.title} data={content?.newArrivals?.data} />
      {content?.pages?.shop?.sections &&
        content?.pages?.shop?.sections?.map((item, index) => <Category key={item?.title + index} {...item} />)}
      <Footer data={content?.footer} />
    </>
  )
}

export default Shop