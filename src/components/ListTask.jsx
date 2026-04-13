import { useDispatch, useSelector } from 'react-redux'
import { setFilter } from '../features/tasks/tasksSlice'
import Task from './Task'

function ListTask() {
  const dispatch = useDispatch()
  const { tasks, filter } = useSelector((state) => state.tasks)

  const filteredTasks = tasks.filter((task) => {
    if (filter === 'done') {
      return task.isDone
    }
    if (filter === 'notDone') {
      return !task.isDone
    }
    return true
  })

  return (
    <section className="task-list-container">
      <div className="filters">
        <button type="button" onClick={() => dispatch(setFilter('all'))}>
          All
        </button>
        <button type="button" onClick={() => dispatch(setFilter('done'))}>
          Done
        </button>
        <button type="button" onClick={() => dispatch(setFilter('notDone'))}>
          Not done
        </button>
      </div>

      {filteredTasks.length === 0 ? (
        <p className="empty-message">No tasks found for this filter.</p>
      ) : (
        <ul className="task-list">
          {filteredTasks.map((task) => (
            <Task key={task.id} task={task} />
          ))}
        </ul>
      )}
    </section>
  )
}

export default ListTask
