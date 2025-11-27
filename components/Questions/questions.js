import s from "./questions.module.scss";
import { Button } from "@/components/ui/buttons";

export default function Questions() {
  return (
    <div className={s["questions"]}>
      <div className={s["body"]}>
        <div className={s["text"]}>
          <h2>Остались вопросы?</h2>
          <h4>
            Мы всегда на связи. Напишите нам, если не нашли ответ или не уверены
            в выборе.
          </h4>
        </div>
        <div className={s["cards"]}>
          <div className={s["wrapper"]}>
            <img
              className={s["mobile"]}
              src="/images/Questions/manWithLamp.jpg"
              alt="manWithLamp"
            />
            <img
              className={s["full"]}
              src="/images/Questions/manWithLampFull.jpg"
              alt="manWithLamp"
            />
          </div>
          <div className={s["Questions"]}>
            <div className={s["Question1"]}>
              <p className={s["email"]}>E-mail</p>
              <p className={s["mailAdress"]}>maks.rodionov.2026@bk.ru</p>
            </div>
            <div className={s["Question2"]}>
              <p className={s["sociales"]}>Telegram / WhatsApp</p>
              <p className={s["number"]}>+7 996 330 05 22</p>
            </div>
            <div className={s["Question3"]}>
              <p className={s["responce"]}>Мы отвечаем в течение дня </p>
              <p className={s["responceTime"]}>с 10:00 до 19:00 по МСК</p>
            </div>
          </div>
        </div>
        <Button variant="secondary" className={s["questionsButton"]}>
          Задать&nbsp;вопросы
        </Button>
      </div>
    </div>
  );
}
