import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Container, Row, Col, Spinner, Button, Alert } from "react-bootstrap";

const MeteoDetails = () => {
  const { cityName, date } = useParams();
  const navigate = useNavigate();

  const [hourlyData, setHourlyData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchHourly = async () => {
      try {
        const URL = `https://api.openweathermap.org/data/2.5/forecast?q=${cityName},It&appid=c4733ed7ad97b69c68ba1399e0591e1a&lang=it&units=metric`;
        const response = await fetch(URL);
        if (!response.ok) throw new Error("Errore nel caricamento dettagli");

        const data = await response.json();

        const filtered = data.list.filter((item) => item.dt_txt.includes(date));

        setHourlyData(filtered);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchHourly();
  }, [cityName, date]);

  const formattedDate = new Date(date).toLocaleDateString("it-IT", {
    weekday: "long",
    day: "numeric",
    month: "long",
  });

  return (
    <Container className="mt-4 pb-5">
      <Button
        variant="outline-light"
        className="mb-3"
        onClick={() => navigate("/")}
      >
        ← Torna alla Home
      </Button>

      <h2 className="text-white text-center mb-4">
        Previsioni orarie per {cityName} <br />
        <span className="fs-5 text-white-50">{formattedDate}</span>
      </h2>

      {loading && (
        <div className="text-center">
          <Spinner animation="border" variant="primary" />
        </div>
      )}

      {error && <Alert variant="danger">{error}</Alert>}

      {!loading && !error && hourlyData.length === 0 && (
        <Alert variant="warning" className="text-center">
          Nessun dato disponibile.
        </Alert>
      )}

      <Row className="justify-content-center">
        {hourlyData.map((item, idx) => (
          <Col key={idx} xs={12} md={8} lg={6} className="mb-3">
            <div
              style={{
                background:
                  "linear-gradient(180deg, #1a193e3d 0%, #0d0e3970 100%)",
                borderRadius: "15px",
                padding: "20px",
                color: "white",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                boxShadow: "0 4px 6px rgba(0,0,0,0.1)",
              }}
            >
              <div className="fs-4 fw-bold">
                {item.dt_txt.split(" ")[1].slice(0, 5)}
              </div>

              <div className="d-flex align-items-center">
                <img
                  src={`https://openweathermap.org/img/wn/${item.weather[0].icon}.png`}
                  alt="icon"
                  style={{ width: "50px" }}
                />
                <span className="ms-2 text-capitalize">
                  {item.weather[0].description}
                </span>
              </div>

              <div className="text-end">
                <div className="fs-3 fw-bold">
                  {Math.round(item.main.temp)}°
                </div>
                <div className="small opacity-75">
                  Vento: {Math.round(item.wind.speed)} m/s
                </div>
              </div>
            </div>
          </Col>
        ))}
      </Row>
    </Container>
  );
};

export default MeteoDetails;
