import React, { useEffect, useState } from "react";
import { Container, Row, Col, Spinner, Alert } from "react-bootstrap";
import { useNavigate } from "react-router-dom";

const Previsioni = ({ city }) => {
  const [forecast, setForecast] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchForecast = async () => {
      if (!city) return;

      try {
        setLoading(true);
        setError(null);

        const URL = `https://api.openweathermap.org/data/2.5/forecast?q=${city},It&appid=c4733ed7ad97b69c68ba1399e0591e1a&lang=it&units=metric`;

        const response = await fetch(URL);
        if (!response.ok) {
          throw new Error("Errore nel recupero delle previsioni");
        }

        const data = await response.json();

        const dailyData = data.list.filter((reading) =>
          reading.dt_txt.includes("12:00:00")
        );

        setForecast(dailyData);
      } catch (err) {
        console.error(err);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchForecast();
  }, [city]);

  if (loading)
    return (
      <div className="text-center mt-4">
        <Spinner animation="border" variant="primary" />
      </div>
    );
  if (error)
    return (
      <Alert variant="danger" className="container mt-4 text-center">
        {error}
      </Alert>
    );
  if (forecast.length === 0) return null;

  return (
    <Container className="mt-5 mb-5">
      <h4 className="text-center mb-4 text-white">
        Previsioni prossimi 5 giorni
      </h4>
      <Row className="justify-content-center">
        {forecast.map((day, index) => {
          const dateStr = day.dt_txt.split(" ")[0];

          return (
            <Col
              key={index}
              xs={12}
              md={4}
              lg={2}
              className="mb-3"
              onClick={() => navigate(`/details/${city}/${dateStr}`)}
              style={{ cursor: "pointer" }}
            >
              <div
                style={{
                  background:
                    "linear-gradient(180deg, #1a193e3d 0%, #0d0e3970 100%)",
                  borderRadius: "15px",
                  color: "white",
                  padding: "15px 10px",
                  textAlign: "center",
                  boxShadow: "0 5px 15px rgba(0,0,0,0.1)",
                  height: "100%",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "center",
                  alignItems: "center",
                  transition: "transform 0.2s",
                }}
                onMouseEnter={(e) =>
                  (e.currentTarget.style.transform = "scale(1.02)")
                }
                onMouseLeave={(e) =>
                  (e.currentTarget.style.transform = "scale(1)")
                }
              >
                <p className="fw-bold mb-1" style={{ fontSize: "1.1rem" }}>
                  {new Date(day.dt_txt).toLocaleDateString("it-IT", {
                    weekday: "short",
                    day: "numeric",
                  })}
                </p>

                <img
                  className="d-none d-md-block"
                  src={`https://openweathermap.org/img/wn/${day.weather[0].icon}@2x.png`}
                  alt="icona meteo"
                  style={{ width: "60px", height: "60px" }}
                />

                <h3 className="fw-bold mb-1">{Math.round(day.main.temp)}°</h3>

                <p
                  className="small mb-0 text-capitalize opacity-75 d-none d-md-block"
                  style={{ fontSize: "0.85rem" }}
                >
                  {day.weather[0].description}
                </p>
              </div>
            </Col>
          );
        })}
      </Row>
    </Container>
  );
};

export default Previsioni;
