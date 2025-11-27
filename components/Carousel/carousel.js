import s from "./carousel.module.scss";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, FreeMode } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/free-mode";
import { Button } from "@/components/ui/buttons";
import { useState } from "react";
import Card from "../Card/card";

export default function Carousel({ items, title }) {
  const [isBeginning, setIsBeginning] = useState(true);
  const [isEnd, setIsEnd] = useState(false);
  const handleSlideChange = (swiper) => {
    setIsBeginning(swiper.isBeginning);
    setIsEnd(swiper.isEnd);
  };

  return (
    <div className={s["container"]}>
      <div className={s["header"]}>
        <h2 className={s["title"]}>{title}</h2>
        <div className={s["navButtons"]}>
          <div className={s["left"]}>
            <Button
              disabled={isBeginning}
              className={`prev-shoe-nav ${s["navButton"]}
              ${!isBeginning ? s["navButtonActive"] : ""}
              `}
            >
              {isBeginning ? (
                <img
                  className={s["disabledButtonArrowLeft"]}
                  src="/images/Buttons/disabledButton.svg"
                  alt="disabledButton"
                />
              ) : (
                <img
                  className={s["activeButtonArrowLeft"]}
                  src="/images/Buttons/activeButton.svg"
                  alt="activeButton"
                />
              )}
            </Button>
          </div>
          <div className={s["right"]}>
            <Button
              disabled={isEnd}
              className={`next-shoe-nav ${s["navButton"]} ${
                !isEnd ? s["navButtonActive"] : ""
              }`}
            >
              {isEnd ? (
                <img
                  className={s["activeButtonArrowRight"]}
                  src="/images/Buttons/disabledButton.svg "
                  alt="disabledButton"
                />
              ) : (
                <img
                  className={s["disabledButtonArrowRight"]}
                  src="/images/Buttons/activeButton.svg "
                  alt="activeButton"
                />
              )}
            </Button>
          </div>
        </div>
      </div>

      <Swiper
        className={s["swiper"]}
        // Подключаем модули
        modules={[Navigation, FreeMode]}
        // Включаем свободный режим, как в вашем примере
        freeMode={true}
        // Указываем классы наших кастомных кнопок
        navigation={{
          prevEl: ".prev-shoe-nav",
          nextEl: ".next-shoe-nav",
        }}
        onSlideChange={handleSlideChange}
        breakpoints={{
          320: {
            slidesPerView: "auto",
            spaceBetween: 12,
          },
          1024: {
            slidesPerView: 3,
            spaceBetween: 24,
          },
        }}
      >
        {items.map((item) => (
          <SwiperSlide key={item.id} className={s["slide"]}>
            <Card item={item} />
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}
