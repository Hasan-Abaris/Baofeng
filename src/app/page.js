import Image from "next/image";
import Bannerpage from "./Banner/page";
import Categorypage from "./Category/page";
import Categorysectionpage from "./CategorySection/page";
import Productpage from "./productsection/page";
import NewArrivals from "@/components/productsection";

export default function Home() {
  return (
<div>
 
  <Bannerpage/>
  <Categorypage/>
  <Categorysectionpage/>
  <NewArrivals/>
</div>
  );
}
