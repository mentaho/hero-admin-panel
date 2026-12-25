// Задача для этого компонента:
// Фильтры должны формироваться на основании загруженных данных
// Фильтры должны отображать только нужных героев при выборе
// Активный фильтр имеет класс active
// Изменять json-файл для удобства МОЖНО!
// Представьте, что вы попросили бэкенд-разработчика об этом
import { useHttp } from "../../hooks/http.hook";
import { useDispatch, useSelector } from "react-redux";
import { useEffect } from "react";
import { filtersFetched, activeFilterChanged } from "../heroesList/heroesSlice";

const HeroesFilters = () => {
  const dispatch = useDispatch();
  const { request } = useHttp();
  const filters = useSelector((state) => state.heroes.filters);
  const activeFilter = useSelector((state) => state.heroes.activeFilter);

  useEffect(() => {
    request("http://localhost:3001/filters")
      .then((data) => dispatch(filtersFetched(data)))
      .catch((error) => console.log(error.message));
  }, [request, dispatch]);

  return (
    <div className="card shadow-lg mt-4">
      <div className="card-body">
        <p className="card-text">Отфильтруйте героев по элементам</p>
        <div className="btn-group">
          {filters.map((item) => {
            return (
              <button
                onClick={() => dispatch(activeFilterChanged(item.value))}
                key={item.value}
                className={`btn ${item.className} ${item.value === activeFilter ? "active" : ""} `}
              >
                {item.name}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default HeroesFilters;
