import React, { useEffect, useState } from "react";
import { Spinner, Alert } from "react-bootstrap";

const HumidityWidget = ({ city }) => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      if (!city) return;
      try {
        setLoading(true);
        const API_KEY = "c4733ed7ad97b69c68ba1399e0591e1a";
        const URL = `https://api.openweathermap.org/data/2.5/weather?q=${city},It&appid=${API_KEY}&units=metric`;
        const response = await fetch(URL);
        if (!response.ok) throw new Error("Errore");
        const result = await response.json();
        setData(result);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [city]);

  if (loading)
    return (
      <div className="text-center text-white">
        <Spinner size="sm" animation="border" />
      </div>
    );
  if (error || !data) return null;

  return (
    <div
      style={{
        background: "linear-gradient(180deg, #1a193e3d 0%, #0d0e3970 100%)",
        borderRadius: "20px",
        color: "white",
        padding: "20px",
        textAlign: "center",
        boxShadow: "0 5px 15px rgba(0,0,0,0.1)",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
      }}
    >
      <h5 className="opacity-75">Umidità</h5>
      <div style={{ fontSize: "2.5rem", fontWeight: "bold" }}>
        {data.main.humidity}%
      </div>
      <p className="small mb-0">Umidità relativa</p>
    </div>
  );
};

export default HumidityWidget;
