import { useState, useEffect } from "react";
import Navbar from "../components/Navbar";

import {
  collection,
  onSnapshot,
  updateDoc,
  doc
} from "firebase/firestore";

import { db } from "../firebase/firebaseConfig";

function Dashboard() {

  const [tasks, setTasks] = useState([]);

  useEffect(() => {

    const unsubscribe = onSnapshot(
      collection(db, "tasks"),
      (snapshot) => {

        const taskList = [];

        snapshot.forEach((document) => {
          taskList.push({
            id: document.id,
            ...document.data()
          });
        });

        setTasks(taskList);
      }
    );

    return () => unsubscribe();

  }, []);

  const handleComplete = async (id) => {

    try {

      await updateDoc(
        doc(db, "tasks", id),
        {
          status: "Completed"
        }
      );

    } catch (error) {

      console.log(error);

    }
  };

  return (
    <>
      <Navbar />

      <div className="dashboard">

        <h1>Dashboard</h1>

        <div className="stats-container">

          <div className="stat-card">
            <h2>{tasks.length}</h2>
            <p>Total Tasks</p>
          </div>

          <div className="stat-card">
            <h2>
              {
                tasks.filter(
                  task => task.status === "Completed"
                ).length
              }
            </h2>
            <p>Completed</p>
          </div>

          <div className="stat-card">
            <h2>
              {
                tasks.filter(
                  task => task.status === "Pending"
                ).length
              }
            </h2>
            <p>Pending</p>
          </div>

        </div>

        <h2
          style={{
            marginTop: "30px"
          }}
        >
          My Tasks
        </h2>

        {tasks.map((task) => (

          <div
            key={task.id}
            style={{
              background: "white",
              padding: "15px",
              marginTop: "15px",
              borderRadius: "10px",
              boxShadow:
                "0 2px 8px rgba(0,0,0,0.1)"
            }}
          >

            <h3>{task.title}</h3>
            <p>{task.description}</p>

            <p
              style={{
                color:
                  task.priority === "High"
                    ? "red"
                    : task.priority === "Medium"
                    ? "orange"
                    : "green"
              }}
            >
              difficulty: {task.difficulty}
            </p>

            <p>
              Status: {task.status}
            </p>

            <br />

            {
              task.status === "Pending" ? (

                <button
                  onClick={() =>
                    handleComplete(task.id)
                  }
                  style={{
                    background: "green",
                    color: "white",
                    border: "none",
                    padding: "8px 12px",
                    borderRadius: "5px",
                    cursor: "pointer"
                  }}
                >
                  Mark as Completed
                </button>

              ) : (

                <button
                  style={{
                    background: "#2563eb",
                    color: "white",
                    border: "none",
                    padding: "8px 12px",
                    borderRadius: "5px"
                  }}
                >
                  Completed ✓
                </button>

              )
            }

          </div>

        ))}

      </div>
    </>
  );
}

export default Dashboard;