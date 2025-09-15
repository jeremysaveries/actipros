function Card({ title, description, buttonText, onButtonClick }) {
  return (
    <>
      <div className="card">
        <h3 className="cardTitle">{title}</h3>
        <p className="cardDescription">{description}</p>
        <img src="" alt="pictureActivity" />
        <button className="cardButton" onClick={onButtonClick}>
          {buttonText}
        </button>
      </div>
    </>
  );
}

export default Card;
