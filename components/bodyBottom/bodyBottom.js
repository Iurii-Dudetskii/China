import s from "./bodyBottom.module.scss";
import { Button } from "@/components/ui/buttons";

export default function BodyBottom() {
  return (
    <div className={s.bodyBottom}>
      <div className={s.clouds}></div>
      <div className={s.body}>
        <img src="/images/body/bodyBottom/iconWrapper.svg" alt="" />
        <h2>Каждый день – сухо, мягко и безопасно</h2>
        <p>
          Подгузники-трусики «Ама Ама»: ультратонкие и дышащие, гипоаллергенные
          и без отдушек. <br className={s["full"]} />
          Рельефный слой и японский суперабсорбент удерживают влагу до 12 часов,
          а Q-посадка 
          <br className={s["full"]} />и эластичные бортики дарят свободу
          движений. Индикатор заполненности, влагостойкая{" "}
          <br className={s["full"]} />
          застёжка и утилизационная лента – быстро и чисто для родителей.
        </p>
      </div>
    </div>
  );
}
