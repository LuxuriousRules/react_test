
import Navbar from "../components/layout/Navbar";
import LoadingBanner from "../components/layout/LoadingBanner";
import TitleBanner from "../components/layout/TitleBanner";
import Timer from "../components/layout/ui/Timer"
import ShopBuyCollection from "../components/layout/ShopBuyCollection";



function Main () {


    return(
    <>
     <LoadingBanner/>
     <Navbar/>
     <TitleBanner/>
     <Timer/>
     <ShopBuyCollection/>
     
    </>
    );
}

export default Main;