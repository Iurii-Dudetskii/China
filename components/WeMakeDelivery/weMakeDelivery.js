import s from "./weMakeDelivery.module.scss";
import { Button } from "@/components/ui/buttons";

export default function WeMakeDelivery() {
  return (
    <div className={s["weMakeDelivery"]}>
      <div className={s["body"]}>
        <div className={s["text"]}>
          <h2>
            Мы осуществляем доставку <br />
            по всей России
          </h2>
          <h3>
            Обращаем внимание, что стоимость доставки рассчитывается на этапе
            оформления заказа автоматически
          </h3>
        </div>
        <div className={s["cards"]}>
          <div className={s["card"]}>
            <h2>Способы доставки</h2>
            <p>
              Доставка товаров осуществляется в любой регион России с помощью
              транспортных компаний: СДЭК, Почта России или Boxberry
            </p>
          </div>
          <div className={s["card"]}>
            <h2>Сроки доставки</h2>
            <p>
              Срок доставки составляет от 3 до 10 рабочих дней в зависимости от
              удаленности региона
            </p>
          </div>
          <div className={s["card"]}>
            <h2>Все товары в наличии</h2>
            <p>
              Срок доставки составляет от 3 до 10 рабочих дней в зависимости от
              удаленности региона
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
