import data from "./../data.json";

import "./App.css";

function App() {
  return (
    <div className="w-screen min-h-screen bg-neutral-900">
      <div className="mx-40 mt-4 flex justify-between items-center bg-neutral-800 p-4 rounded-lg">
        <img className="w-[100px]" src="./assets/images/logo.svg" alt="Logo" />
        <img
          className="w-[30px]"
          src="./assets/images/icon-sun.svg"
          alt="Theme toggle"
        />
      </div>

      <div className="mt-8 mx-40 flex justify-between items-center">
        <h1 className="text-white !text-[20px] font-bold">Extensions List</h1>

        <div className="flex gap-4">
          <button className="!bg-[var(--color-clr-red-700)] text-gray-400 px-4 py-2 !rounded-[50px] hover:!bg-[var(--color-clr-red-700)]">
            All
          </button>
          <button className="!bg-[var(--color-clr-neutral-800)] text-gray-400 px-4 py-2 !rounded-[50px]">
            Active
          </button>
          <button className="!bg-[var(--color-clr-neutral-800)] text-gray-400 px-4 py-2 !rounded-[50px]">
            Inactive
          </button>
        </div>
      </div>

      <div className="mt-6 mx-40 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {data.categories.map((category, index) => (
          <div
            key={category.logo || index}
            className="flex flex-col justify-between bg-neutral-800 p-3 rounded-2xl h-40"
          >
            <div className="flex items-start gap-3">
              <img
                className="w-12 h-12 object-cover"
                src={category.logo}
                alt={`${category.name} logo`}
              />
              <div className="flex flex-col gap-1 flex-1">
                <h2 className="text-white text-sm font-bold">
                  {category.name}
                </h2>
                <p className="text-gray-300 text-xs line-clamp-2">
                  {category.description}
                </p>
              </div>
            </div>

            <div className="flex justify-between items-center">
              <button className="bg-neutral-700 text-gray-400 rounded-2xl px-3 py-1 text-sm hover:bg-neutral-600 transition-colors">
                Remove
              </button>

              <label className="inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  className="sr-only peer"
                  defaultChecked={category.isActive}
                />
                <div className="relative w-11 h-6 bg-gray-600 rounded-full peer-checked:bg-red-700 transition-colors">
                  <span className="absolute left-1 top-1 w-4 h-4 bg-white rounded-full transition-transform peer-checked:translate-x-5"></span>
                </div>
                <span className="ml-2 text-sm text-gray-300">
                  {category.isActive ? "Active" : "Inactive"}
                </span>
              </label>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
