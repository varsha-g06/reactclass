import Task from "./Task";

function TaskDetail({ tasks, setTasks, putTask, deleteTask }) {
  return (
    <div className="task-detail">
      {tasks.map((task) => (
        <Task
          key={task.id}
          task={task}
          tasks={tasks}
          setTasks={setTasks}
          putTask={putTask}
          deleteTask={deleteTask}
        />
      ))}
    </div>
  );
}

export default TaskDetail;