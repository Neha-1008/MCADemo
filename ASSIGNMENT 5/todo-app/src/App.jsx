import Namee1 from "./assets/Component/MyName"

import MyName from "./assets/Component/MyName";

import "./App.css"

import List from "./assets/Component/list";

//import Heading from "./assets/Component/Heading";

import EmptyList from "./assets/Component/EmptyList";

import Container from "./assets/Component/Container";

// import React from "react";

export default function App() {

let sublist = ["java", "python", "c++", "javascript", "css"];

let namee = "Vaishnavi";

let session = "React Session";

return (

<div className="App">

<Container>

<EmptyList emptyList={sublist}></EmptyList>

<List arr={sublist}></List>



</Container>

</div>
)
}