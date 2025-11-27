import s from "./busketBody.module.scss";
import { Button } from "@/components/ui/buttons";
import { useState } from "react";
import Input from "../input/input";
import BusketItem from "../BusketItem/busketItem";

export default function BusketBody() {
  return (
    <div className={s["body"]}>
      <div className={s["busket"]}>
        <div className={s["pathlinks"]}>
          <a href="#">Главная</a>
          <img src="/images/Basket/arrowBusket.svg" alt="" />
          <a href="">Корзина</a>
        </div>
        <h2>Корзина</h2>
        {/* Я так подозреваю в будущем отрисовывать это дело мапами */}
        <BusketItem />
        <BusketItem />
        <div className={s["resume"]}>
          <div className={s["cost"]}>
            <p>Стоимость</p>
            <p>2 757 ₽</p>
          </div>
          <div className={s["promo"]}>
            <p>Скидка</p>
            <p>– 0 ₽</p>
          </div>
          <div className={s["delivery"]}>
            <p>Доставка</p>
            <p>199 ₽</p>
          </div>
        </div>
        <div className={s["finally"]}>
          <h3>Итого</h3>
          <h3>2 956 ₽</h3>
        </div>
      </div>

      <div className={s["payment"]}>
        <h2>Реквизиты</h2>
        <form className={s["form"]}>
          <Input type="text" label={"ФИО"} placeholder="Петров Иван Иваныч" />
          <Input
            type="phone"
            label={"Телефон"}
            placeholder="- (---) --- ----"
          />
          <Input type="text" label={"E-mail"} placeholder="info@russhop.ru" />
          <Input
            type="text"
            label={"Адрес"}
            placeholder="г. Москва, ул. Примерная, д. 12"
          />
          <div className={s["wrapper"]}>
            <div className={s["checkboxRow"]}>
              <input
                type="checkbox"
                id="agreement"
                className={s["checkbox"]}
                required
              />
              <label htmlFor="agreement" className={s["checkboxLabel"]}>
                Я согласен с Условиями Оферты
              </label>
            </div>
            <Button variant="secondary" size="large" className={s["submit"]}>
              Оплатить
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
