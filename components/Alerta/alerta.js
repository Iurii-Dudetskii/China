import s from "./alerta.module.scss";
import { Button } from "@/components/ui/buttons";

export default function Alerta() {
  return (
    <div className={s["alerta"]}>
      <div className={s["body"]}>
        <div className={s["text"]}>
          <h2>Перед заказом важно знать</h2>
          <h4>
            Мы не принимаем возвраты — это честно и прозрачно. Мы держим низкие
            цены за счёт этого правила. Пожалуйста, сверяйтесь с таблицей
            размеров перед заказом. Если сомневаетесь — напишите нам, мы
            подскажем.
          </h4>
        </div>
        <Button variant="primaryBlack">К&nbsp;покупкам</Button>
      </div>
    </div>
  );
}
