import { useEffect, useState } from "react";
import { Keyboard } from "react-native";

/** iOS tells it before the keyboard moves, so that a layout can move with it. */
export function useIsKeyboardVisible(): boolean {
  const [isVisible, setIsVisible] = useState(() => Keyboard.isVisible());

  useEffect(() => {
    const subscriptions = [
      Keyboard.addListener("keyboardWillShow", () => setIsVisible(true)),
      Keyboard.addListener("keyboardDidShow", () => setIsVisible(true)),
      Keyboard.addListener("keyboardWillHide", () => setIsVisible(false)),
      Keyboard.addListener("keyboardDidHide", () => setIsVisible(false)),
    ];

    return () => {
      for (const subscription of subscriptions) {
        subscription.remove();
      }
    };
  }, []);

  return isVisible;
}
