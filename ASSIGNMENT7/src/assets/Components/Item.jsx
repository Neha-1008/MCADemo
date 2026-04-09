function Item({ name }) {
  return (
    <li className="item">
      <span>{name}</span>
      <button className="buyBtn">Buy</button>
    </li>
  );
}

export default Item;