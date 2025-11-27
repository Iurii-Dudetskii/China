import Footer from "@/components/Footer/footer";
import s from "./busket.module.scss";
import { Button } from "@/components/ui/buttons";
import { useState } from "react";
import BusketBody from "@/components/BusketBody/busketBody";
import HeaderNavPanel from "@/components/HeaderNavPanel/headerNavPanel";

export default function Buscket() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div>
      <div className={s["wrapper"]}>
        <HeaderNavPanel />
      </div>
      <BusketBody />
      <Footer />
      <script
        src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.7/dist/js/bootstrap.bundle.min.js"
        integrity="sha384-ndDqU0Gzau9qJ1lfW4pNLlhNTkCfHzAVBReH9diLvGRem5+R9g2FzA8ZGN954O5Q"
        crossOrigin="anonymous"
      ></script>
    </div>
  );
}
