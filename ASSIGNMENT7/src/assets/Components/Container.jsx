export default function Container({ children }) {
  return (
    <div style={{ border: "2px solid black", margin: "20px", padding: "20px" }}>
      {children}
    </div>
  );
}