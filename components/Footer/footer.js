import { Button } from "../ui/buttons";
import s from "./footer.module.scss";

export default function Footer() {
  return (
    <footer className={`${s["container"]} `}>
      <div className={s["body"]}>
        <div className={s["catalog"]}>
          <h4>Каталог</h4>
          <a href="#">Одежда</a>
          <a href="#">Обувь </a>
          <a href="#">Косметика</a>
          <a href="#">Товары для дома</a>
        </div>

        <div className={s["aboutUs"]}>
          <h4>О НАС</h4>
          <a href="#">Преимущества </a>
          <a href="#">Доставка</a>
          <a href="#">Этапы оформления</a>
          <a href="#">Контакты</a>
        </div>
        <div className={s["contakts"]}>
          <h4>Контакты</h4>
          <p>+7 996 330 05 22</p>
          <p>maks.rodionov.2026@bk.ru</p>
        </div>
        <div className={s["footnote"]}>
          <img src="/images/Footer/starWhite.svg" alt="footnote" />
          <p>
            Подпишитесь на рассылку обновлений по электронной почте и будьте в
            курсе последних новостей{" "}
          </p>
          <div className={s["inputBlock"]}>
            <input
              type="email"
              placeholder="Введите e-mail"
              className={s["emailInput"]}
            />
            <Button variant="secondary" className={s["sand"]}>
              Отправить
            </Button>
          </div>
          <p className={s["lastAlert"]}>
            Отправляя эту форму, вы соглашаетесь с{" "}
            <a className={s["underlineHref"]} href="#">
              политикой конфиденциальности
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
