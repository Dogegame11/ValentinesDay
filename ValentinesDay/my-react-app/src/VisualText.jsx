import { useEffect, useRef, useState } from "react";

function wrapText(ctx, text, x, y, maxWidth, lineHeight) {
  const words = text.split(" ");
  let line = "";
  let testLine;
  let metrics;
  let testWidth;
  let currentY = y;

  for (let n = 0; n < words.length; n++) {
    testLine = line + words[n] + " ";
    metrics = ctx.measureText(testLine);
    testWidth = metrics.width;

    if (testWidth > maxWidth && n > 0) {
      ctx.fillText(line, x, currentY);
      line = words[n] + " ";
      currentY += lineHeight;
    } else {
      line = testLine;
    }
  }

  ctx.fillText(line, x, currentY);
}

export default function NovelCanvas({
  text = "",
  onNext,
  choices,
  onChoice,
  yesScale = 1,
  finalImage = null,
}) {
  const canvasRef = useRef(null);
  const [displayedText, setDisplayedText] = useState("");
  const [charIndex, setCharIndex] = useState(0);
  const [imageObj, setImageObj] = useState(null);
  const [showImage, setShowImage] = useState(false); // для затримки показу фото

  // reset при зміні тексту або фінального фото
  useEffect(() => {
    setDisplayedText("");
    setCharIndex(0);
    setShowImage(false);

    if (finalImage) {
      const img = new Image();
      img.src = finalImage.photo;
      setImageObj(img);
    } else {
      setImageObj(null);
    }
  }, [text, finalImage]);

  // ефект друкування тексту
  useEffect(() => {
    if (!text) return;

    if (charIndex >= text.length) {
      if (imageObj) {
        const timer = setTimeout(() => {
          setShowImage(true);
        }, 2000);
        return () => clearTimeout(timer);
      }
      return;
    }

    const timeout = setTimeout(() => {
      setDisplayedText((prev) => prev + text[charIndex]);
      setCharIndex((prev) => prev + 1);
    }, 30);

    return () => clearTimeout(timeout);
  }, [charIndex, text, imageObj]);

  // малювання на canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // якщо є фінальне фото і таймер спрацював — малюємо його
    if (imageObj && showImage) {
      ctx.drawImage(imageObj, 0, 0, canvas.width, canvas.height);
      return;
    }

    // фон
    ctx.fillStyle = "#d86abd";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // текст
    ctx.fillStyle = "white";
    ctx.font = "36px Arial";
    ctx.textBaseline = "top";
    ctx.padding = "20px";
    wrapText(ctx, displayedText, 40, 80, canvas.width - 80, 32);
  }, [displayedText, imageObj, showImage]);

  return (
    <div>
      <canvas
        ref={canvasRef}
        width={800}
        height={400}
        style={{
          border: "1px solid #444",
          cursor: "pointer",
        }}
        onClick={() => {
          if (charIndex < text.length) {
            setDisplayedText(text);
            setCharIndex(text.length);
          } else if (!choices && onNext) {
            onNext();
          }
        }}
      />
      {/* Кнопки під полотном */}
      {choices && charIndex >= text.length && (
        <div
          style={{
            marginTop: 20,
            display: "flex",
            gap: 20,
            justifyContent: "center",
          }}
        >
          {choices.map((choice, index) => (
            <button
              key={index}
              style={{
                padding: "10px 20px",
                fontSize: choice.text === "Так" ? 18 * yesScale : 18,
                backgroundColor: "#80da9e",
                border: "none",
                borderRadius: 6,
                cursor: "pointer",
              }}
              onClick={() => onChoice(choice)}
            >
              {choice.text}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
