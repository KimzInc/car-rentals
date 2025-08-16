export default function Spinner({ size = 16, color = "currentColor" }) {
  return (
    <span
      className="spinner"
      style={{
        width: size,
        height: size,
        borderColor: color,
      }}
    ></span>
  );
}
