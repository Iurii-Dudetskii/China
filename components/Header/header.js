import s from "./header.module.scss";
import { Button } from "@/components/ui/buttons";
import { useState } from "react";
import HeaderNavPanel from "../HeaderNavPanel/headerNavPanel";

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className={s["header"]}>
      <HeaderNavPanel />
      <div className={s["body"]}>
        <div className={s["text"]}>
          <h1>
            Китайские товары по доступным ценам — <br />
            <span> с доставкой по всей России </span>
          </h1>
          <h4>
            Хорошее качество, реальные фото и честные цены — всё в наличии, без
            ожидания{" "}
          </h4>
          <Button variant="secondary" className={s["goToSoppingButton"]}>
            Перейти&nbsp;к&nbsp;покупкам
            <img src="/images/Buttons/Arrow 1 wight.svg" alt="Go to shopping" />
          </Button>
        </div>
        <div className={`${s["backGroundWrapper"]}  ${s["mobile"]} `}>
          <img src="/images/Header/BackgroundHeader.svg" alt="background" />
        </div>
      </div>
    </header>
  );
}
