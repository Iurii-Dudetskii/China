"use client";
import s from "./bodyCatalog.module.scss";
import { useRef } from "react";
import { Button } from "@/components/ui/buttons";
import { useState } from "react";

export default function BodyCatalog() {
  const [counts, setCounts] = useState([0, 0, 0]);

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
    <div className={s["bodyCatalog"]} id="catalog">
      <div className={s["text"]}>
        <p>Ваша выгодная покупка в Ама Ама</p>
        <h3>Каталог товаров</h3>
      </div>
      <div className={s["carusel"]}>
        <div className={s["item"]}>
          <img src="/images/body/catalog/productImage12_20kg.svg" alt="" />
          <div className={s.nameAndPrice}>
            <p className={s.name}>
              Подгузники АМА АМА <br />
              дет.12-20кг XL 46шт
            </p>
            <p className={s.price}>919 ₽</p>
          </div>
          <p className={s.category}>Трусики-памперсы</p>
          <div className={s.wrapper}>
            <div className={s.numberInput}>
              <Button
                variant="secondary"
                size="small"
                type="button"
                onClick={() => stepDown(0)}
                disabled={counts[0] === 0}
              >
                <img src="/images/body/catalog/minus.svg" alt="" />
              </Button>
              <input type="number" value={counts[0]} readOnly />
              <Button
                variant="secondary"
                size="small"
                type="button"
                onClick={() => stepUp(0)}
              >
                <img src="/images/body/catalog/plus.svg" alt="" />
              </Button>
            </div>
            <Button variant="secondary" size="medium">
              Купить
            </Button>
          </div>
        </div>
        <div className={s["item"]}>
          <img src="/images/body/catalog/productImage16kg.svg" alt="" />
          <div className={s.nameAndPrice}>
            <p className={s.name}>
              Подгузники АМА АМА <br />
              дет.16+кг XXL 42шт
            </p>
            <p className={s.price}>919 ₽</p>
          </div>
          <p className={s.category}>Трусики-памперсы</p>
          <div className={s.wrapper}>
            <div className={s.numberInput}>
              <Button
                variant="secondary"
                size="small"
                type="button"
                onClick={() => stepDown(1)}
                disabled={counts[1] === 0}
              >
                <img src="/images/body/catalog/minus.svg" alt="" />
              </Button>
              <input type="number" value={counts[1]} readOnly />
              <Button
                variant="secondary"
                size="small"
                type="button"
                onClick={() => stepUp(1)}
              >
                <img src="/images/body/catalog/plus.svg" alt="" />
              </Button>
            </div>
            <Button variant="secondary" size="medium">
              Купить
            </Button>
          </div>
        </div>
        <div className={s["item"]}>
          <img
            src="/images/body/catalog/productImage12_20kgOtraVez.svg"
            alt=""
          />
          <div className={s.nameAndPrice}>
            <p className={s.name}>
              Подгузники АМА АМА <br />
              дет.12-20кг XL 46шт
            </p>
            <p className={s.price}>919 ₽</p>
          </div>
          <p className={s.category}>Трусики-памперсы</p>
          <div className={s.wrapper}>
            <div className={s.numberInput}>
              <Button
                variant="secondary"
                size="small"
                type="button"
                onClick={() => stepDown(2)}
                disabled={counts[2] === 0}
              >
                <img src="/images/body/catalog/minus.svg" alt="" />
              </Button>
              <input type="number" value={counts[2]} readOnly />
              <Button
                variant="secondary"
                size="small"
                type="button"
                onClick={() => stepUp(2)}
              >
                <img src="/images/body/catalog/plus.svg" alt="" />
              </Button>
            </div>
            <Button variant="secondary" size="medium">
              Купить
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
