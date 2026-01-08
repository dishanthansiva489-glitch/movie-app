import React from "react";

const MovieItem = ({ movie, onToggle, onRemove }) => {
  return (
    <div className="flex justify-between items-center bg-gray-100 dark:bg-gray-700 p-3 rounded mb-2">
      <span className={movie.watched ? "line-through opacity-60" : ""}>
        {movie.title}
      </span>

      <div className="space-x-2">
        <button
          onClick={() => onToggle(movie.id)}
          className="bg-yellow-500 text-white px-3 py-1 rounded"
        >
          {movie.watched ? "Unwatch" : "Watched"}
        </button>

        <button
          onClick={() => onRemove(movie.id)}
          className="bg-red-500 text-white px-3 py-1 rounded"
        >
          Remove
        </button>
      </div>
    </div>
  );
};

export default MovieItem;
