document.addEventListener('DOMContentLoaded', () => {
  const taskInput  = document.getElementById("text-input");
  const addTaskBtn = document.getElementById("add-task-btn");
  const taskList   = document.getElementById("task-list");

  const addTask = (event) => {
    event.preventDefault();
    const taskText = taskInput.value.trim();
    if (!taskText) return;

    const li = document.createElement('li');
    li.innerHTML = `
      <input type="checkbox" class="checkbox">
      <span>${taskText}</span>
      <div class="task-buttons">
        <button type="button" class="edit-btn">
          <i class="fa-solid fa-pen-to-square"></i>
        </button>
        <button type="button" class="delete-btn">
          <i class="fa-solid fa-delete-left"></i>
        </button>
      </div>
    `;

    const checkbox = li.querySelector('.checkbox');
    const editBtn  = li.querySelector('.edit-btn');
    const deleteBtn = li.querySelector('.delete-btn');

   
    checkbox.addEventListener('change', () => {
      const checked = checkbox.checked;
      li.classList.toggle('completed', checked);
      editBtn.disabled = checked;
      editBtn.style.opacity = checked ? '0.5' : '1';
      editBtn.style.pointerEvents = checked ? 'none' : 'auto';
    });

  
    editBtn.addEventListener('click', () => {
      if (!checkbox.checked) {
        taskInput.value = li.querySelector('span').textContent;
        li.remove();
      }
    });


    deleteBtn.addEventListener('click', () => li.remove());

    taskList.appendChild(li);
    taskInput.value = "";
  };

  addTaskBtn.addEventListener('click', addTask);
  taskInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') addTask(e);
  });
});
