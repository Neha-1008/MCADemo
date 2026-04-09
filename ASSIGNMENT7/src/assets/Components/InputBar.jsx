import { useState } from "react";

function InputBar({ onAdd }) {
  const [value, setValue] = useState("");

  const handleAdd = () => {
    onAdd(value);
    setValue("");
  };

  return (
    <div className="inputBar">
      <input
        type="text"
        placeholder="Add food here"
        value={value}
        onChange={(e) => setValue(e.target.value)}
      />
      <button onClick={handleAdd}>Add</button>
    </div>
  );
}

export default InputBar;