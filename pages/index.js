import Alerta from "@/components/Alerta/alerta";
import Carousel from "@/components/Carousel/carousel";
import EverethinkYouNeed from "@/components/EverethinkYouNeed/everethinkYouNeed";
import Footer from "@/components/Footer/footer";
import Header from "@/components/Header/header";
import Questions from "@/components/Questions/questions";
import Steps from "@/components/Steps/steps";
import WeMakeDelivery from "@/components/WeMakeDelivery/weMakeDelivery";
import WhyTheyChoose from "@/components/whyTheyChoose/whyTheyChoose";
import {
  mockShoes,
  mockCloths,
  mockCosmetics,
  mockHousehold,
  mockTitleShoes,
  mockTitleCloths,
  mockTitleCosmetics,
  mockTitleHousehold,
} from "@/data/catalogsData";

export default function Home() {
  return (
    <div>
      <Header />
      <EverethinkYouNeed />
      <Carousel items={mockCloths} title={" "} />
      <WhyTheyChoose />
      <Steps />
      <Carousel items={mockShoes} title={mockTitleShoes} />
      <WeMakeDelivery />
      <Carousel items={mockCosmetics} title={mockTitleCosmetics} />
      <Alerta />
      <Carousel items={mockHousehold} title={mockTitleHousehold} />
      <Questions />
      <Footer />
    </div>
  );
}
