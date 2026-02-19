function FilterBar({ currentFilter, setFilter }) {
  return (
    <div style={{ margin: "15px 0" }}>
      <button onClick={() => setFilter("all")}>All</button>
      <button onClick={() => setFilter("active")} style={{ marginLeft: "5px" }}>
        Active
      </button>
      <button onClick={() => setFilter("completed")} style={{ marginLeft: "5px" }}>
        Completed
      </button>
    </div>
  );
}

export default FilterBar;
