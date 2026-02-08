import { useState } from "react";

export default function InputButtonExample() {
  const [text, setText] = useState("");

  const handleSubmit = () => {
    console.log(text); 
    setText("");       
  };

  return (
    <div className="center">
      <input
        type="text"
        placeholder="Type here"
        value={text}
        onChange={(e) => setText(e.target.value)} // Input change handler
      />

      <button className="btn" onClick={handleSubmit}>Submit</button>  {/* button */}
    </div>
  );
}
