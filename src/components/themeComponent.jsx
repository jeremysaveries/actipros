function ThemeComponent() {
  return (
    <>
      <div className="bannerContainer">
        <div className="themeText">
          <p className="themeResume">thème du mois</p>
          <h4 className="themeDescription">Noël</h4>
        </div>
        <div className="themeImageContainer">
          <img
            className="imageThemeOfMonth"
            src="./images/sapin.png"
            alt="themeofmonth"
          />
        </div>
      </div>
      <a className="themelink" rel="stylesheet" href="">
        voir toute les fiches à l'honneur
      </a>
    </>
  );
}
export default ThemeComponent;
