import Item from "./Item";

function List({ items }) {
  return (
    <ul className="list">
      {items.map((item, index) => (
        <Item key={index} name={item} />
      ))}
    </ul>
  );
}

export default List;