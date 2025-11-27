"use client";
import s from "./busketItem.module.scss";
import { Button } from "@/components/ui/buttons";
import { useState } from "react";
import { useRef } from "react";

export default function BusketItem() {
  const [counts, setCounts] = useState([3, 2]); // По идее, вместо 3 2 должны приходить цифры, которые мы накликали в каталоге

  const stepUp = (idx) => {
    const newCounts = counts.map((currentValue, index) => {
      if (index === idx) {
        return currentValue + 1;
      } else {
        return currentValue;
      }
    });
    setCounts(newCounts);
  };

  const stepDown = (idx) => {
    const newCounts = counts.map((currentValue, index) => {
      if (index === idx && currentValue > 0) {
        return currentValue - 1;
      } else {
        return currentValue;
      }
    });
    setCounts(newCounts);
  };
  return (
    <div className={s["busket_item"]}>
      <img
        src="/images/Basket/MockItem1.png"
        alt=""
        className={s["productImage"]}
      />
      <div className={s["item_details"]}>
        <div className={s["wrapper"]}>
          <div className={s["details_name"]}>
            <p>Бады</p>
            <h4>Beauty blend — Бьюти бленд</h4>
          </div>
          {/* Добавить OnClick И соответствующий функционал для картинки*/}
          <img
            className={s["trashImage"]}
            src="/images/Basket/trashImage.png"
            alt=""
          />
        </div>

        <div className={s["details_input"]}>
          <div className={s["input_number"]}>
            <Button
              variant="secondary"
              size="small"
              type="button"
              onClick={() => stepDown(0)}
              disabled={counts[0] === 0}
            >
              <img src="/images/body/catalog/minus.svg" alt="" />
            </Button>
            <input
              type="number"
              value={counts[0]}
              readOnly // НАДО ли?? чтобы не вводили вручную?
            />
            <Button
              variant="secondary"
              size="small"
              type="button"
              onClick={() => stepUp(0)}
            >
              <img src="/images/body/catalog/plus.svg" alt="" />
            </Button>
          </div>
          <h3>1 838 ₽</h3>
        </div>
      </div>
    </div>
  );
}
