import React from "react";
import "./Hero.css";

export default function Hero() {
  return (
    <section className="hero">
      <div className="hero-content">
        <img src="/assets/logo.png" alt="Logo CodCamel" className="logo" />
        <h1 className="title">
          Sistemas sob medida com integração de IA
        </h1>
        <h2 className="subtitle">
          Para grandes, médios e pequenos negócios
        </h2>
        <img src="/assets/banner.png" alt="Banner" className="banner" />
      </div>
    </section>
  );
}
