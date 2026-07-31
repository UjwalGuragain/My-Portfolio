import { useEffect, useState } from "react";

export function useTypingText(words: string[], typeSpeed = 90, holdDelay = 1400) {
  const [text, setText] = useState("");

  useEffect(() => {
    if (!words.length) {
      return;
    }

    let wordIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let timeoutId: number;

    const tick = () => {
      const currentWord = words[wordIndex % words.length];

      if (isDeleting) {
        charIndex -= 1;
        setText(currentWord.slice(0, charIndex));
      } else {
        charIndex += 1;
        setText(currentWord.slice(0, charIndex));
      }

      if (!isDeleting && charIndex === currentWord.length) {
        isDeleting = true;
        timeoutId = window.setTimeout(tick, holdDelay);
        return;
      }

      if (isDeleting && charIndex === 0) {
        isDeleting = false;
        wordIndex += 1;
      }

      timeoutId = window.setTimeout(tick, isDeleting ? 45 : typeSpeed);
    };

    timeoutId = window.setTimeout(tick, typeSpeed);

    return () => window.clearTimeout(timeoutId);
  }, [holdDelay, typeSpeed, words]);

  return text;
}
