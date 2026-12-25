import { useForm } from "react-hook-form";
import { v4 as uuidv4 } from "uuid";
import { useHttp } from "../../hooks/http.hook";
import { heroAdded } from "../heroesList/heroesSlice";
import { useDispatch, useSelector } from "react-redux";

const HeroesAddForm = () => {
  const { register, handleSubmit, reset } = useForm({
    defaultValues: { name: "", description: "", element: "" },
  });
  const { request } = useHttp();
  const dispatch = useDispatch();
  const filters = useSelector((state) => state.heroes.filters);

  const onSubmit = (data) => {
    const newHero = {
      ...data,
      id: uuidv4(),
    };
    request("http://localhost:3001/heroes", "POST", JSON.stringify(newHero))
      .then(() => dispatch(heroAdded(newHero)))
      .then(() => reset())
      .catch((error) => console.log(error.message));
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="border p-4 shadow-lg rounded">
      <div className="mb-3">
        <label htmlFor="name" className="form-label fs-4">
          New hero name
        </label>
        <input
          type="text"
          {...register("name", { required: true })}
          className="form-control"
          id="name"
          placeholder="What's my name?"
        />
      </div>

      <div className="mb-3">
        <label htmlFor="text" className="form-label fs-4">
          Description
        </label>
        <textarea
          {...register("description", { required: true })}
          className="form-control"
          id="text"
          placeholder="What can I do?"
          style={{ height: "130px" }}
        />
      </div>

      <div className="mb-3">
        <label htmlFor="element" className="form-label">
          Choose the hero's element
        </label>
        <select {...register("element", { required: true })} className="form-select" id="element">
          <option value="" disabled>
            My element is...
          </option>

          {filters
            .filter((item) => item.value !== "all")
            .map((item) => {
              return (
                <option key={item.value} value={item.value}>
                  {item.name}
                </option>
              );
            })}
        </select>
      </div>

      <button type="submit" className="btn btn-primary">
        Create
      </button>
    </form>
  );
};

export default HeroesAddForm;
