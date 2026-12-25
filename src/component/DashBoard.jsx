
import { useEffect, useState } from "react";
import "../style/DashBoard.css";
import Sidebar from "./sidebar";
import { getTodos, createTodo, deleteTodo, completeTodo, editTodo } from "../services/todoService";

function DashBoard({ onLogout, theme, setTheme }) {

  const [todos, setTodos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [activeView, setActiveView] = useState("dashboard");

  const [title, setTitle] = useState("");
  const [editingTodoId, setEditingTodoId] = useState(null);
  const [editTitle, setEditTitle] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [priorityFilter, setPriorityFilter] = useState("all");
  const [priority, setPriority] = useState("medium");
  const [editPriority, setEditPriority] = useState("medium");
  const [sortBy, setSortBy] = useState("priority");
  const [currentPage, setCurrentPage] = useState(1);


  function handleLogout() {
    sessionStorage.removeItem("accessToken");
    onLogout();

  }
  async function handleCreateTodo(event) {
    event.preventDefault();
    if (!title.trim()) {
      setError("Todo title is required");
      return;
    }

    try {
      setError("");



      const response = await createTodo(title, priority);

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to create todo");
      }

      setTodos(prevTodos => [...prevTodos, data.todo]);
      setTitle("");

    } catch (error) {
      setError(error.message);
    }
  }
  async function handleDeleteTodo(id) {
    try {
      setError("");

      const response = await deleteTodo(id)

      if (!response.ok) {
        throw new Error("Failed to delete todo");
      }

      // Remove deleted Todo from React state
      setTodos(prevTodos =>
        prevTodos.filter(todo => todo.id !== id)
      );

    } catch (error) {
      setError(error.message);
    }
  }

  async function handleCompleteTodo(id) {
    try {
      setError("");

      const response = await completeTodo(id);

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to complete todo");
      }

      setTodos(prevTodos =>
        prevTodos.map(todo =>
          todo.id === id ? data.todo : todo
        )
      );

    } catch (error) {
      setError(error.message);
    }
  }


  const handleEditTodo = async (id) => {
    if (!editTitle.trim()) {
      setError("Todo title cannot be empty");
      return;
    }

    setError("");

    try {
      const response = await editTodo(id, editTitle, editPriority);

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to edit todo");
      }

      setTodos(prevTodos =>
        prevTodos.map(todo =>
          todo.id === id ? data.todo : todo
        )
      );

      setEditingTodoId(null);
      setEditTitle("");

    } catch (error) {
      setError(error.message);
    }
  };
  useEffect(() => {

    async function fetchTodos() {

      try {
        setLoading(true);
        setError("");

        // Get todos through the todoService
        const data = await getTodos();

        setTodos(data.todos);

      } catch (error) {

        if (error.status === 401) {
          sessionStorage.removeItem("accessToken");
          onLogout();
          return;
        }

        setError(error.message);

      } finally {
        setLoading(false);
      }
    }

    fetchTodos();

  }, []);





  const completedTodos = todos.filter(todo => todo.completed).length;
  const pendingTodos = todos.length - completedTodos;
  const visibleTodos = todos.filter(todo => {
    const matchesView =
      activeView === "completed"
        ? todo.completed
        : activeView === "pending"
          ? !todo.completed
          : true;

    const matchesSearch = todo.title
      .toLowerCase()
      .includes(searchTerm.toLowerCase());

    const matchesPriority =
      priorityFilter === "all" ||
      todo.priority === priorityFilter;

    return matchesView && matchesSearch && matchesPriority;
  });

  // Outside filter
  const priorityOrder = {
    high: 1,
    medium: 2,
    low: 3
  };

  const sortedTodos = [...visibleTodos].sort((a, b) => {
    // return priorityOrder[a.priority] - priorityOrder[b.priority];

    if (sortBy === "priority") {
      return priorityOrder[a.priority] - priorityOrder[b.priority];
    }
    if (sortBy === "title-asc") {
      return a.title.localeCompare(b.title)

    }
    if (sortBy === "title-desc") {
      return b.title.localeCompare(a.title)

    }
  });

  const todosPerPage = 5;

  const startIndex = (currentPage - 1) * todosPerPage;

  const endIndex = startIndex + todosPerPage;

  const paginatedTodos = sortedTodos.slice(startIndex, endIndex);
  ///
  const totalPages = Math.max(
    1,
    Math.ceil(sortedTodos.length / todosPerPage)
  );
  useEffect(() => {
    if (currentPage > totalPages) {
      setCurrentPage(totalPages);
    }
  }, [currentPage, totalPages]);


  if (loading) {
    return <h2>Loading your Todos...</h2>;
  }
  return (
    <div className="dashboard-layout">

      {/* Sidebar */}
      <Sidebar
        onLogout={handleLogout}
        activeView={activeView}
        onNavigate={setActiveView}
      />

      {/* Main Dashboard */}
      <main className="dashboard-main">

        {activeView === "settings" ? (


          <section className="settings-section">
            <h1>Settings</h1>
            <p>Customize your TodoFlow experience.</p>

            <div className="settings-card">
              <h2>Appearance</h2>
              <p>Choose your preferred application theme.</p>

              <div className="theme-options">

                <button
                  className={theme === "light" ? "theme-option selected" : "theme-option"}
                  onClick={() => setTheme("light")}
                >
                  ☀️ Light Theme
                </button>

                <button
                  className={theme === "dark" ? "theme-option selected" : "theme-option"}
                  onClick={() => setTheme("dark")}
                >
                  🌙 Dark Theme
                </button>

              </div>
            </div>

            <div className="settings-card">
              <h2>Account</h2>
              <p>Your account is protected with authentication.</p>
            </div>
          </section>


        ) : activeView === "about" ? (

          <section className="about-section">

            <h1>About TodoFlow</h1>

            <p className="about-subtitle">
              Organize your day. Achieve more.
            </p>

            <div className="about-card">
              <h2>Welcome to TodoFlow!</h2>

              <p>
                TodoFlow is a task management application designed
                to help users organize their daily activities,
                manage their tasks, and improve productivity.
              </p>
            </div>

            <div className="about-card">
              <h2>Our Features</h2>

              <ul>
                <li>Create and manage daily tasks.</li>
                <li>Mark tasks as completed.</li>
                <li>View pending and completed tasks.</li>
                <li>Secure user authentication.</li>
                <li>Delete tasks when they are no longer needed.</li>
                <li>Edit existing tasks.</li>
              </ul>
            </div>

            <div className="about-card">
              <h2>Our Technology</h2>

              <p>Frontend: React.js</p>
              <p>Backend: Node.js and Express.js</p>
              <p>Database: PostgreSQL</p>
              <p>Authentication: JWT</p>
            </div>

            <div className="about-card">
              <h2>Our Mission</h2>

              <p>
                Our mission is to make daily task management
                simple, organized, and accessible for everyone.
              </p>
            </div>

            <p className="about-footer">
              Thank you for using TodoFlow!
            </p>

          </section>

        ) : (

          <>

            <header className="dashboard-header">
              <h1>
                {activeView === "dashboard" && "My Todo Dashboard"}
                {activeView === "tasks" && "My Tasks"}
                {activeView === "completed" && "Completed Tasks"}
                {activeView === "pending" && "Pending Tasks"}
              </h1>
            </header>

            {/* Dashboard Statistics */}
            {activeView === "dashboard" && (
              <>

                <h2>Welcome Back!</h2>
                <p>Manage your daily tasks here.</p>

                <div className="todo-stats">

                  <div className="stat-card">
                    <h3>{todos.length}</h3>
                    <p>Total Todos</p>
                  </div>

                  <div className="stat-card">
                    <h3>{completedTodos}</h3>
                    <p>Completed</p>
                  </div>

                  <div className="stat-card">
                    <h3>{pendingTodos}</h3>
                    <p>Pending</p>
                  </div>

                </div>

              </>
            )}

            {/* Create Todo */}
            {(activeView === "dashboard" || activeView === "tasks") && (
              <form onSubmit={handleCreateTodo}>

                <input
                  type="text"
                  value={title}

                  onChange={event => setTitle(event.target.value)}
                  placeholder="Enter your todo"
                />

                <button type="submit">Add Todo</button>
                <select value={priority}
                  onChange={event => setPriority(event.target.value)}>
                  <option value={"low"}>low

                  </option>
                  <option value={"medium"}>medium

                  </option>
                  <option value={"high"}>high

                  </option>

                </select>

              </form>
            )}

            {error && <p className="error">{error}</p>}

            {/* Todo List */}
            <div className="todo-list">

              <h2>
                {activeView === "completed"
                  ? "Completed Tasks"
                  : activeView === "pending"
                    ? "Pending Tasks"
                    : "My Tasks"}
              </h2>


              <input
                className="todo-search"
                type="text"
                placeholder="Search your todos..."
                value={searchTerm}
                onChange={event => { setSearchTerm(event.target.value); setCurrentPage(1) }}
              />
              <select value={priorityFilter}
                onChange={event => { setPriorityFilter(event.target.value); setCurrentPage(1) }} >
                <option value="all">All Priority</option>
                <option value="low">LOW</option>
                <option value="medium">MEDIUM</option>
                <option value="high">HIGH</option>
              </select>
              <select
                value={sortBy}
                onChange={event => setSortBy(event.target.value)}
              >
                <option value="priority">Priority</option>
                <option value="title-asc">Title (A-Z)</option>
                <option value="title-desc">Title (Z-A)</option>
              </select>
              <button onClick={() => { setSearchTerm(""); setPriorityFilter("all"); setSortBy("priority"); setCurrentPage(1) }}>
                Clear Search
              </button>




              {visibleTodos.length === 0 ? (

                <p>
                  {searchTerm
                    ? "No matching todos found."
                    : "No tasks found."}
                </p>

              ) : (

                paginatedTodos.map(todo => (

                  <div className="todo-card" key={todo.id}>

                    {/* Edit Button */}
                    <button
                      onClick={() => {
                        setEditingTodoId(todo.id);
                        setEditTitle(todo.title);
                        setEditPriority(todo.priority)
                      }}
                    >
                      Edit
                    </button>


                    {/* Conditional Rendering */}
                    {editingTodoId === todo.id ? (

                      <>
                        <input
                          type="text"
                          value={editTitle}
                          onChange={event =>
                            setEditTitle(event.target.value)
                          }
                        />
                        <select
                          value={editPriority}
                          onChange={event => setEditPriority(event.target.value)}
                        >
                          <option value="low">Low</option>
                          <option value="medium">Medium</option>
                          <option value="high">High</option>
                        </select>

                        <button
                          onClick={() => handleEditTodo(todo.id)}
                        >
                          Save
                        </button>

                        <button
                          onClick={() => {
                            setEditingTodoId(null);
                            setEditTitle("");
                          }}
                        >
                          Cancel
                        </button>
                      </>

                    ) : (
                      <div className="todo-info">

                        <h3 className="todo-title">
                          {todo.title}
                        </h3>

                        <span className={`todo-status ${todo.completed ? "completed" : "pending"}`}>
                          {todo.completed ? "Completed" : "Pending"}
                        </span>

                        <div className="todo-priority">
                        
                          <span className={`priority-badge ${todo.priority}`}>
                            {todo.priority}
                          </span>
                        </div>

                      </div>

                    )}

                    {/* Complete Button */}
                    {!todo.completed && (
                      <button
                        onClick={() => handleCompleteTodo(todo.id)}
                      >
                        Complete
                      </button>
                    )}

                    {/* Delete Button */}
                    <button
                      onClick={() => handleDeleteTodo(todo.id)}
                    >
                      Delete
                    </button>

                  </div>

                ))


              )}

            </div>

            {totalPages > 1 && (
              <div className="pagination">

                <button
                  disabled={currentPage <= 1}
                  onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
                >
                  Previous
                </button>

                <span>Page {currentPage} of {totalPages}</span>

                <button
                  disabled={currentPage >= totalPages}
                  onClick={() => setCurrentPage(prev => prev + 1)}
                >
                  Next
                </button>

              </div>
            )}


          </>
        )}



      </main>

    </div>
  );
}



export default DashBoard;