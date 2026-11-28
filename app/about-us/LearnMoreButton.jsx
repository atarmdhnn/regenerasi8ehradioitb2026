"use client";

import { useRef } from "react";
import ButtonPrimary from "@/app/components/ButtonPrimary";

<<<<<<< HEAD
export default function LearnMoreButton({ targetId = "our-journey" }) {
  const targetRef = useRef(null);

  const handleClick = () => {
    targetRef.current ??= document.getElementById(targetId);
=======
export default function LearnMoreButton() {
  const targetRef = useRef(null);

  const handleClick = () => {
    if (!targetRef.current) {
      targetRef.current = document.getElementById("our-journey");
    }
>>>>>>> 6926b6c088563d5fc52a793969d274d9003d6efe
    targetRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <ButtonPrimary onClick={handleClick} className="px-8 py-3 text-lg">
      Learn More
    </ButtonPrimary>
  );
}