import s from "./steps.module.scss";
import { Button } from "@/components/ui/buttons";

export default function Steps() {
  return (
    <div className={s["stepsComponent"]}>
      <div className={s["text"]}>
        <h2>
          Этапы <br />
          оформления заказа
        </h2>
        <h3>
          Всё просто и быстро — на <br />
          всё про всё меньше 2 минут
        </h3>
      </div>
      <div className={s["body"]}>
        <div className={s["wrapper"]}>
          <img
            className={s["mobile"]}
            src="/images/Steps/GirlWithLamp.jpg"
            alt="GirlWithLamp"
          />{" "}
          <img
            className={s["full"]}
            src="/images/Steps/GirlWithLampFull.jpg"
            alt="GirlWithLamp"
          />{" "}
        </div>
        <div className={s["cards"]}>
          <div className={s["card"]}>
            <h2>1</h2>
            <div className={s["cardText"]}>
              <p className={s["title"]}>Выберите товар и нужный размер</p>
              <p className={s["content"]}>
                Внимательно изучите каталог, выберите понравившуюся модель и
                ориентируйтесь на таблицу размеров, чтобы сделать правильный
                выбор
              </p>
            </div>
          </div>
          <div className={s["card"]}>
            <h2>2</h2>
            <div className={s["cardText"]}>
              <p className={s["title"]}>Нажмите "Купить" или "В корзину"</p>
              <p className={s["content"]}>
                Выберите подходящий размер, укажите количество единиц товара и
                нажмите кнопку «Купить», затем проверьте корзину
              </p>
            </div>
          </div>
          <div className={s["card"]}>
            <h2>3</h2>
            <div className={s["cardText"]}>
              <p className={s["title"]}>Укажите данные для доставки</p>
              <p className={s["content"]}>
                Укажите адрес доставки и контактные данные для связи — это
                необходимо для отправки вашего заказа
              </p>
            </div>
          </div>
          <div className={s["card"]}>
            <h2>4</h2>
            <div className={s["cardText"]}>
              <p className={s["title"]}>
                Получите подтверждение на почту или в мессенджер
              </p>
              <p className={s["content"]}>
                После оформления заказа вы получите подтверждение на указанную
                почту или в мессенджер
              </p>
            </div>
          </div>
          <div className={s["card"]}>
            <h2>5</h2>
            <div className={s["cardText"]}>
              <p className={s["title"]}>
                Мы отправим заказ в течение 1–3 рабочих дней
              </p>
              <p className={s["content"]}>
                Этого времени нам достаточно, чтобы все тщательно проверить и
                надежно упаковать
              </p>
            </div>
          </div>
          <Button variant="secondary" className={s["selectProduct"]}>
            Выбрать&nbsp;товар
          </Button>
        </div>
      </div>
    </div>
  );
}
