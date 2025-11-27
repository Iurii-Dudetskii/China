import Link from "next/link";
import s from "@/components/EverethinkYouNeed/everethinkYouNeed.module.scss";

export default function EverethinkYouNeed() {
  return (
    <div className={s["everethinkYouNeed"]}>
      <div className={s["mobile"]}>
        <Link href="#" className={s["stapsHref"]}>
          Этапы оформления заказа
        </Link>
        <p>Всё просто и быстро — на всё про всё меньше 2 минут</p>
      </div>
      <div className={s["full"]}>
        <h2>Всё, что вам нужно — в одном месте</h2>
        <p>
          Товары из Китая, которые приятно удивляют: по цене, по качеству и по
          скорости доставки
        </p>
      </div>
    </div>
  );
}
