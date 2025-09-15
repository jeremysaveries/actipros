import React from "react";
import "./Reset.css";
import "./App.css";
import "./components/css/theme.css";
import "./components/css/categories.css";

import Header from "./components/header";
import Description from "./components/description";
import Button from "./components/button";
import Card from "./components/card";
import ThemeComponent from "./components/themeComponent";
import CategoriesCard from "./components/categoriesCard";

function App() {
  return (
    <div className="appContainer">
      <Header />
      <Description />
      <Button>
        <span>s'inscrire</span>
      </Button>
      <div className="lastCardContainer">
        <h3 className="lastCardText">les dernieres fiches crées</h3>
      </div>
      <div className="cardContainer">
        <Card></Card>
        <Card></Card>
      </div>

      <h3 className="themeTittle">A l'honneur ce mois-çi</h3>
      <ThemeComponent />
      <h3 className="categoriesTittle">Par thème </h3>
      <div className="categoriesCardContainer">
        <CategoriesCard />
        <CategoriesCard />
      </div>
      {/* autres contenus */}
    </div>
  );
}

export default App;
