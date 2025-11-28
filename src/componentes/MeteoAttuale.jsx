import React, { useEffect, useState } from "react";
import { Container, Row, Col, Spinner, Alert } from "react-bootstrap";

const MeteoAttuale = ({ city }) => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      if (!city) return;

      try {
        setLoading(true);
        setError(null);

        const URL = `https://api.openweathermap.org/data/2.5/weather?q=${city},It&appid=c4733ed7ad97b69c68ba1399e0591e1a&lang=it&units=metric`;

        const response = await fetch(URL);

        if (!response.ok) {
          throw new Error(`Città "${city}" non trovata`);
        }

        const result = await response.json();
        setData(result);
      } catch (error) {
        console.error("Errore fetch:", error);
        setError(error.message);
        setData(null);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [city]);

  if (loading) {
    return (
      <Container className="text-center mt-5">
        <Spinner animation="border" role="status" variant="primary">
          <span className="visually-hidden">Caricamento...</span>
        </Spinner>
      </Container>
    );
  }

  if (error) {
    return (
      <Container className="mt-4">
        <Alert variant="danger" className="text-center fw-bold">
          {error}
        </Alert>
      </Container>
    );
  }

  if (!data) return null;

  return (
    <Container className="d-flex justify-content-center mt-4">
      <div
        style={{
          background: "linear-gradient(180deg, #1a193e3d 0%, #0d0e3970 100%)",
          borderRadius: "20px",
          color: "white",
          padding: "40px 20px",
          boxShadow: "0 10px 25px rgba(0,0,0,0.2)",
          textAlign: "center",
          width: "100%",
          maxWidth: "500px",
        }}
      >
        <h2
          style={{ fontSize: "2.5rem", fontWeight: "500", marginBottom: "0" }}
        >
          {data.name}
        </h2>

        <p
          style={{
            fontSize: "1.2rem",
            textTransform: "capitalize",
            opacity: "0.9",
          }}
        >
          {data.weather[0].description}
        </p>

        <div
          style={{
            fontSize: "6rem",
            fontWeight: "200",
            lineHeight: "1",
            margin: "10px 0",
          }}
        >
          {Math.round(data.main.temp)}°
        </div>

        <div className="mb-4">
          <span className="mx-2 fs-5">
            Min: {Math.round(data.main.temp_min)}°
          </span>
          <span className="mx-2 fs-5">
            Max: {Math.round(data.main.temp_max)}°
          </span>
        </div>

        <div
          style={{
            borderTop: "1px solid rgba(255, 255, 255, 0.3)",
            margin: "20px 0",
          }}
        ></div>

        <Row>
          <Col xs={6} className="border-end border-white-50">
            <div style={{ fontSize: "0.9rem", opacity: "0.8" }}>Umidità</div>
            <div style={{ fontSize: "1.2rem", fontWeight: "600" }}>
              {data.main.humidity}%
            </div>
          </Col>
          <Col xs={6}>
            <div style={{ fontSize: "0.9rem", opacity: "0.8" }}>Vento</div>
            <div style={{ fontSize: "1.2rem", fontWeight: "600" }}>
              {Math.round(data.wind.speed)} m/s
            </div>
          </Col>
        </Row>
      </div>
    </Container>
  );
};

export default MeteoAttuale;
