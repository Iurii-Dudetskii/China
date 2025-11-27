import s from "./headerNavPanel.module.scss";
import { Button } from "@/components/ui/buttons";
import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function HeaderNavPanel({ bgColor }) {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    if (isOpen) {
      document.body.classList.add("body--lock");
    } else {
      document.body.classList.remove("body--lock");
    }
  }, [isOpen]);

  const pathname = usePathname();
  const isHomePage = pathname === "/";
  const catalogLink = isHomePage ? "#catalog" : "/#catalog";

  return (
    <header className={`${s["header"]} ${s[bgColor]} `}>
      <div className={`${s["navPanelMobile"]}  ${s["mobile"]} `}>
        <div className={s["serchPanel"]}>
          <div className={s["starAndBurgerWrapper"]}>
            <div
              className={`${s["burger"]} ${isOpen ? s["active"] : ""}`}
              onClick={() => setIsOpen(!isOpen)}
            >
              <span></span>
            </div>
            <img
              src="/images/HeaderNavPanel/star.svg"
              alt="to the end for more information"
            />
          </div>
          <div className={s["lupaAndBasketWrapper"]}>
            <img src="/images/HeaderNavPanel/lupa.svg" alt="serch" />{" "}
            <img src="/images/HeaderNavPanel/Basket.svg" alt="basket" />
          </div>
        </div>
      </div>

      <div className={`${s["navPanel"]} ${s["full"]} `}>
        <div className={s["starWrapper"]}>
          <img src="/images/HeaderNavPanel/star.svg" alt="" />
        </div>
        <div className={s["serchPanel"]}>
          <div className={s["catalogLink"]}>
            <img src="/images/HeaderNavPanel/catalogImg.svg" alt="" />
            <p>Каталог</p>
          </div>
          <div className={s["serchLine"]}>
            <input type="text" placeholder="Поиск по каталогу" />
            <div className={s["imageWrapper"]}>
              <img src="/images/HeaderNavPanel/lupaWite.svg" alt="serch" />
            </div>
          </div>
        </div>
        <div className={s["basketWrapper"]}>
          <img src="/images/HeaderNavPanel/Basket.svg" alt="" />
          <p>Корзина</p>
        </div>
      </div>
    </header>
  );
}
