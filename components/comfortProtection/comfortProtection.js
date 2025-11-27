import s from "./comfortProtection.module.scss";
import { Button } from "@/components/ui/buttons";

export default function ComfortProtection() {
  return (
    <div className={s["body"]}>
      <div className={s["comfortProtection"]}>
        <h3>
          Комфорт и защита, продуманные <br className={s["desktopOnly"]} />
          до детали
        </h3>
        <p>
          «Ама Ама» созданы для активных малышей: ультратонкий крой, Q-образная
          анатомическая посадка и эластичная конструкция дают свободу движений,
          а многоуровневое впитывание отвечает за сухость и спокойствие.
        </p>
      </div>

      <div className={s["advantegesAgein"]}>
        <div className={s["advantege"]}>
          <img src="/images/body/comfort/cloudComplited.svg" alt="" />
          <h4>
            Дышащая <br className={s["desktopOnly"]} />
            поверхность
          </h4>
          <p>Циркуляция воздуха снижает риск опрелостей</p>
        </div>
        <div className={s["advantege"]}>
          <img src="/images/body/comfort/layersComlited.svg" alt="" />
          <h4>
            Рельефный <br className={s["desktopOnly"]} />
            внутренний слой
          </h4>
          <p>Быстро отводит влагу от кожи</p>
        </div>
        <div className={s["advantege"]}>
          <img src="/images/body/comfort/gotasDeAguaComlited.svg" alt="" />
          <h4>
            Суперабсорбент + мягкие <br className={s["desktopOnly"]} />
            бортики
          </h4>
          <p>Защита от протеканий днём и ночью</p>
        </div>
      </div>
    </div>
  );
}
