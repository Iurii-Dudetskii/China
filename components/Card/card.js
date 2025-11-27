import Image from "next/image";
import s from "@/components/Card/card.module.scss";
import { Button } from "@/components/ui/buttons";

export default function Card({ item }) {
  return (
    <div className={s["card"]}>
      <div className={s["imageWrapper"]}>
        <Image
          src={item.imageUrl}
          alt={item.name}
          width={250}
          height={250}
          className={s["image"]}
        />
      </div>
      <div className={s["info"]}>
        <p className={s["name"]}>{item.name}</p>
        <p className={s["price"]}>{item.price}₽/шт</p>
      </div>
      <Button className={s["button"]}>Купить</Button>
    </div>
  );
}
