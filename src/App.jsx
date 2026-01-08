import { useReducer, useRef, useContext, useMemo, useCallback } from "react";
import { movieReducer } from "./moviereducer";
import MovieItem from "./movieitem";
import { ThemeContext } from "./themecontext";
import "./App.css";

const App = () => {
  const [movies, dispatch] = useReducer(movieReducer, []);
  const inputRef = useRef();
  const { dark, setDark } = useContext(ThemeContext);

  const addMovie = useCallback(() => {
    const title = inputRef.current.value;
    if (!title) return;
    dispatch({ type: "ADD", payload: title });
    inputRef.current.value = "";
    inputRef.current.focus();
  }, []);

  const toggleMovie = useCallback(id => {
    dispatch({ type: "TOGGLE", payload: id });
  }, []);

  const removeMovie = useCallback(id => {
    dispatch({ type: "REMOVE", payload: id });
  }, []);

  const stats = useMemo(() => {
    const watched = movies.filter(m => m.watched).length;
    return {
      total: movies.length,
      watched
    };
  }, [movies]);

  return (
    <div className="min-h-screen flex justify-center items-center bg-gray-200 dark:bg-gray-900">
      <div className="bg-white dark:bg-gray-800 p-6 rounded shadow-md w-96 text-center">
        <h1 className="text-2xl font-bold mb-4 text-gray-800 dark:text-white">
          Favorite Movies
        </h1>

        <div className="flex gap-2 mb-4">
          <input
            ref={inputRef}
            className="flex-1 border rounded px-2 py-1"
            placeholder="Add a movie..."
          />
          <button
            onClick={addMovie}
            className="bg-blue-500 text-white px-3 rounded"
          >
            Add
          </button>
        </div>

        <button
          onClick={() => setDark(!dark)}
          className="mb-4 bg-green-500 text-white px-3 py-1 rounded"
        >
          Switch to {dark ? "Light" : "Dark"} Theme
        </button>

        {movies.map(movie => (
          <MovieItem
            key={movie.id}
            movie={movie}
            onToggle={toggleMovie}
            onRemove={removeMovie}
          />
        ))}

        <div className="mt-4 text-gray-700 dark:text-gray-300">
          <p>Total Movies: {stats.total}</p>
          <p>Watched Movies: {stats.watched}</p>
        </div>
      </div>
    </div>
  );
};

export default App;
