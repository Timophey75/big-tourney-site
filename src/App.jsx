import React from "react";
import { useState, useEffect } from "react";
import "./App.css";
import logo from "/logo.png";


const images = [
  "/Users/timophey/Downloads/bigtourney-project/public/images/cs2.jpg",
  "/Users/timophey/Downloads/bigtourney-project/public/images/dota2.jpg",
  "/Users/timophey/Downloads/bigtourney-project/public/images/valorant.jpg",
  "/Users/timophey/Downloads/bigtourney-project/public/images/pubg.jpg",
  "/Users/timophey/Downloads/bigtourney-project/public/images/freefire.jpg"
];

function App() {
  const [currentImage, setCurrentImage] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImage((prev) => (prev + 1) % images.length);
    }, 60000); // смена раз в минуту
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="relative w-full h-screen overflow-hidden">
      {/* Фоновые фото */}
      <div className="absolute inset-0">
        {images.map((img, index) => (
          <img
            key={index}
            src={img}
            alt="background"
            className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 ${
              index === currentImage ? "opacity-100" : "opacity-0"
            } blur-sm`}
          />
        ))}
      </div>

      {/* Полупрозрачная тёмная подложка */}
      <div className="absolute inset-0 bg-black/60"></div>

      {/* Контент */}
      <div className="relative z-10 flex flex-col items-center justify-center h-full text-center text-white px-6">
        <h1 className="text-4xl sm:text-6xl font-extrabold text-orange-400 drop-shadow-lg">
          Добро пожаловать в Big Tourney Project
        </h1>

        {/* Маленький текст про проект */}
        <p className="mt-4 max-w-3xl text-sm sm:text-base text-gray-300">
          Приветствуем, дорогой геймер, хотим тебе представить первый большой турнир 
          в России по ПК-играм. В настоящее время проходит набор в турнир по игре Dota 2. 
          Только представь: 1000 команд, матчи по структуре плей-офф, и самое главное — приз 
          за первое место 250 000 рублей! Ограничений по скилу и возрасту нет, 
          поучаствовать может буквально каждый. Собирай свою команду и регистрируйся быстрее!
        </p>

        {/* Кнопка регистрации */}
        <a
          href="#registration"
          className="mt-10 px-8 py-4 bg-orange-500 hover:bg-orange-600 text-lg font-bold rounded-lg shadow-lg transition transform hover:scale-105"
        >
          Регистрация
        </a>
      </div>
    </div>
  );
}

export default App;
