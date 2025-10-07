import { useState, useEffect } from "react";
import { Accelerometer } from "expo-sensors";

export default function StepController() {
  const [passos, setPassos] = useState(0);
  const [valorX, setValorX] = useState(0);

  useEffect(() => {
    Accelerometer.setUpdateInterval(800);

    const subscription = Accelerometer.addListener(({ x }) => {
      setValorX(x);

      if (x > 0.10) {
        setPassos((prev) => prev + 1);
      }
    });
  }, []);

  const reset = () => {
    setPassos(0);
    setValorX(0);
  };

  return { passos, valorX, reset };
}
