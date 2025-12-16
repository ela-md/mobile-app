import Navbar from '../../components/navbar/Navbar'
import ProductsList from '../../components/productlist/ProductsList.jsx'
import Footer from '../../components/footer/Footer.jsx'
function HomePage(){
    return(
       <>
       <Navbar />
       <ProductsList/>
       <Footer />
       </>
    )
}

export default HomePage