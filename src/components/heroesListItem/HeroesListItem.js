import { useDispatch } from "react-redux";

import { heroDeleted } from "../heroesList/heroesSlice";
import { useHttp } from "../../hooks/http.hook";

const HeroesListItem = ({ id, name, description, element }) => {
  let elementClassName;
  const dispatch = useDispatch();
  const { request } = useHttp();
  switch (element) {
    case "fire":
      elementClassName = "bg-danger bg-gradient";
      break;
    case "water":
      elementClassName = "bg-primary bg-gradient";
      break;
    case "wind":
      elementClassName = "bg-success bg-gradient";
      break;
    case "earth":
      elementClassName = "bg-secondary bg-gradient";
      break;
    default:
      elementClassName = "bg-warning bg-gradient";
  }

  const handleDelete = (id) => {
    request(`http://localhost:3001/heroes/${id}`, "DELETE")
      .then(() => dispatch(heroDeleted(id)))
      .catch((err) => console.log(err));
  };

  return (
    <li className={`card flex-row mb-4 shadow-lg text-white ${elementClassName}`}>
      <img
        src="https://upload.wikimedia.org/wikipedia/commons/4/4d/Unkperson.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled"
        className="img-fluid w-25 d-inline"
        alt="unknown hero"
        style={{ objectFit: "cover" }}
      />
      <div className="card-body">
        <h3 className="card-title">{name}</h3>
        <p className="card-text">{description}</p>
      </div>
      <span className="position-absolute top-0 start-100 translate-middle badge border rounded-pill bg-light">
        <button
          type="button"
          className="btn-close btn-close"
          aria-label="Close"
          onClick={() => handleDelete(id)}
        ></button>
      </span>
    </li>
  );
};

export default HeroesListItem;
