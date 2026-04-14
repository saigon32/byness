export default function ItemCard({ item }) {
  return (
    <div style={{ border: "1px solid gray", padding: 10 }}>
      <h3>{item.title}</h3>
      <p>{item.description}</p>
    </div>
  );
}
