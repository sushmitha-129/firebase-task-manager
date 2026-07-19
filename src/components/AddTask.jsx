function AddTask() {
  return (
    <div>
      <h2>Add Task</h2>

      <input
        type="text"
        placeholder="Task Title"
      />

      <br />

      <textarea
        placeholder="Description"
      />

      <br />

      <select>
        <option>High</option>
        <option>Medium</option>
        <option>Low</option>
      </select>

      <br />

      <input type="date" />

      <br />

      <button>Add Task</button>
    </div>
  );
}

export default AddTask;