import React, { useState } from "react";
import "./App.css";
import "bootstrap/dist/css/bootstrap.min.css";
import { BrowserRouter, Routes, Route, useNavigate } from "react-router-dom";
import { Row, Col } from "react-bootstrap";

import MyNav from "./componentes/MyNav";
import MeteoAttuale from "./componentes/MeteoAttuale";
import Previsioni from "./componentes/Previsioni";
import MeteoDetails from "./componentes/MeteoDetails";
import HumidityWidget from "./componentes/HumidityWidget";
import PressureWidget from "./componentes/PressureWidget";
import VisibilityWidget from "./componentes/VisibilityWidget";
import WindWidget from "./componentes/WindWidget";

function AppContent() {
  const [city, setCity] = useState("Milan,it");
  const navigate = useNavigate();

  const handleSearch = (searchCity) => {
    setCity(searchCity);
    navigate("/");
  };

  return (
    <>
      <MyNav onSearch={handleSearch} />

      <Routes>
        <Route
          path="/"
          element={
            <>
              <Row>
                <Col xs={12}>
                  <MeteoAttuale city={city} />
                </Col>
                <Col xs={12}>
                  <Previsioni city={city} />
                </Col>
              </Row>

              <Row className="mt-3 mb-5 px-2">
                <Col xs={12} md={6} lg={3} className="mb-3">
                  <HumidityWidget city={city} />
                </Col>
                <Col xs={12} md={6} lg={3} className="mb-3">
                  <PressureWidget city={city} />
                </Col>
                <Col xs={12} md={6} lg={3} className="mb-3">
                  <WindWidget city={city} />
                </Col>
                <Col xs={12} md={6} lg={3} className="mb-3">
                  <VisibilityWidget city={city} />
                </Col>
              </Row>
            </>
          }
        />

        <Route path="/details/:cityName/:date" element={<MeteoDetails />} />
      </Routes>
    </>
  );
}

function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
}

export default App;
