import React from "react";

const AUDIO_URL = "/buzzer-error.mp3";

const Event = () => {
  const handleClick = () => {
    const audio = new Audio(AUDIO_URL);
    audio.play().catch((error) => {
      console.error("Erro ao tocar o áudio:", error);
      alert("Você foi vitaminado...");
    });
  };

  return (
    <div>
      <button onClick={handleClick}>Clica...</button>
    </div>
  );
};

export default Event;
