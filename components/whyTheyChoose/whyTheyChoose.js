import s from "./whyTheyChoose.module.scss";
import { Button } from "@/components/ui/buttons";

export default function WhyTheyChoose() {
  return (
    <div className={s["whyTheyChooseComponent"]}>
      <div className={s["body"]}>
        <div className={s["text"]}>
          <h2>Почему покупают у нас</h2>
          <h3>
            Список проблем, которые
            <br />
            решает продукт
          </h3>
        </div>
        <div className={s["cards"]}>
          <div className={s["group1"]}>
            <div className={s["cardPorsent"]}>
              <h2>Без переплат</h2>
              <p>Мы работаем напрямую с Китаем и исключили наценки за бренд</p>
            </div>
            <div className={s["cardTime"]}>
              <h2>Быстрая доставка по РФ</h2>
              <p>Всё в наличии — отправим в течение 1–3 дней</p>
            </div>
            <div className={s["cardRuler"]}>
              <h2>Много размеров</h2>
              <p>Указываем реальные таблицы, чтобы вы не промахнулись</p>
            </div>
          </div>
          <div className={s["group2"]}>
            <div className={s["cardCamera"]}>
              <h2>Фото соответствуют реальности</h2>
              <p>
                Вся наша фото- и видеосъёмка — это честная демонстрация товара.
                Никаких обманчивых ракурсов и обработки.
              </p>
            </div>
            <div className={s["cardDialog"]}>
              <h2>Отвечаем быстро</h2>
              <p>
                Мы на связи, чтобы помочь вам с выбором. Просто задайте ваш
                вопрос — найдем лучшее решение.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
