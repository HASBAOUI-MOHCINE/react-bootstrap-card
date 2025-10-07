import React from "react";
import { Card, Container } from "react-bootstrap";
import Name from "./components/Name.jsx";
import Price from "./components/Price.jsx";
import Description from "./components/Description.jsx";
import Image from "./components/Image.jsx";

function App() {
  const firstName = "Mohcine"; // change or leave empty ""

  return (
    <Container className="d-flex flex-column align-items-center mt-5">
      <Card
        style={{
          width: "22rem",
          boxShadow: "0 5px 15px rgba(0,0,0,0.2)",
          borderRadius: "20px",
        }}
        className="p-3"
      >
        <Image />
        <Card.Body className="text-center">
          <Name />
          <Price />
          <Description />
        </Card.Body>
      </Card>

      <div className="mt-4 text-center">
        <h3>Hello, {firstName ? firstName : "there"}!</h3>
        {firstName && (
          <img
            src="https://media.giphy.com/media/hvRJCLFzcasrR4ia7z/giphy.gif"
            alt="wave"
            width="60"
            className="mt-2"
          />
        )}
      </div>
    </Container>
  );
}

export default App;
