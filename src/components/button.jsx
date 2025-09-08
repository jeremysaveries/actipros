// Button.jsx
import { Link } from "react-router-dom";

const Button = ({ to, children }) => {
  if (to) {
    // Si "to" est fourni, on crée un bouton-lien
    return (
      <Link to={to} className="btn">
        {children}
      </Link>
    );
  }
  // Sinon, c'est un bouton classique
  return (
    <div className="btnContainer">
      <button className="btn">{children}</button>
    </div>
  );
};

export default Button;
