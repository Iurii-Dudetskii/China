import s from "@/components/input/input.module.scss";
import React, { useEffect, useState } from "react";

export const Input = React.forwardRef((p, ref) => {
  const [value, setValue] = useState(p.value);

  useEffect(() => {
    setValue(p.value);
  }, [p.value]);

  const handleChange = (e) => {
    setValue(e.target.value);
    if (p.onChange) {
      p.onChange(e);
    }
  };

  return (
    <div className={`${s["block"]} ${s[p.className]} ${s[p.color_scheme]} `}>
      <div className={s["border"]}></div>
      <input
        className={s["input"]}
        type={p.type}
        ref={ref}
        inputMode={p.inputMode}
        value={value}
        required
        onChange={handleChange}
        readOnly={p.readOnly}
        placeholder={p.placeholder}
      />
      <label className={s["label"]}>{p.label}</label>
      <div className={s["border"]}></div>
    </div>
  );
});

export default Input;
