export default function StartButton({ onStart }) {
  return (
    <button
      onClick={onStart}
      style={{
        padding: "16px 32px",
        fontSize: "18px",
        cursor: "pointer",
      }}
    >
      Почати
    </button>
  );
}
