import { Component } from "../../core/Component.js";
import { createColumnElement } from "../Column/Column.js";
import { ACTIONS } from "../../store/actions.js";
import { Modal } from "../Modal/Modal.js";
import { EditModal } from "../EditModal/EditModal.js"
import "./board.css";
 
export class Board extends Component {
  constructor(container, store) {
    super(container, store);
    this.render();
    this.initEventListeners();
  }
 
  render() {
    const state = this.store.getState();
 
    this.container.innerHTML = `
      <div class="kanban-board-container" id = "page">
        <header class="board-header" style="display: flex; justify-content: space-between; align-items: center;">
          <h1 class="board-title">Kanban Project Board</h1>
          <input type="text" class="form-input" id="searchBar" placeholder="Search here..." />
          <select class="btn btn-primary" id="sortOptions">
          <option class="btn-primary" id="">--</option>
            <option class="btn-primary" id="sort">A-Z</option>
            <option class="btn-primary" id="reverseSort">Z-A</option>
          </select>
          <button class="btn btn-primary" id="openModalBtn">+ Add Task</button>
        </header>
        
        <div class="board-columns">
          ${state.columns
            .map((column) => {
              
              const columnTasks = state.tasks.filter(
                (task) => task.columnId === column.id,
              );
              return createColumnElement(column, columnTasks);
            })
            .join("")}
        </div>
      </div>
      <div id="modalContainer"></div>
    `;
  }
 
  initEventListeners() {
    const openModalBtn = document.getElementById("openModalBtn");
    const editButtons = document.getElementsByClassName("edit-button")

    this.container.addEventListener("focusout", (e) =>
    {
      if (e.target.id != "searchBar") {return;}

      for (const task of [...this.store.state.tasks].filter((task) => task.isHighlighted)) {
        task.isHighlighted = false;
        this.store.dispatch({type: ACTIONS.UPDATE_TASK,payload: task})
      }
      
      if (e.target.value) {
        const temp = [...this.store.state.tasks].filter((task) => task.title.includes(e.target.value));
        for (const task of temp) {
          task.isHighlighted = true;
          this.store.dispatch({type: ACTIONS.UPDATE_TASK,payload: task})
        }
      }
    })

    this.container.addEventListener("change", (e) => {
      if (e.target.id != "sortOptions") {return;}
      switch (e.target.options[e.target.selectedIndex].id) {
        case "sort":
          this.store.dispatch({
            type:ACTIONS.UPDATE_TASKS,
            payload: [...this.store.state.tasks].sort((a,b) => a.title.localeCompare(b.title))
          });
          break;
        case "reverseSort":
          this.store.dispatch({
            type:ACTIONS.UPDATE_TASKS,
            payload:[...this.store.state.tasks].sort((a,b) => a.title.localeCompare(b.title) * -1)
          });
          break;
      }
    })
    

    openModalBtn.addEventListener("click", () => {
      const modalContainer = document.getElementById("modalContainer");
      // Створюємо екземпляр модального вікна
      new Modal(modalContainer, this.store);
    });

    this.container.addEventListener("click", (e) => {
      if (e.target.id != "editButton") {
        return;
      }
      // console.log(e.target.getAttribute("data-task-id"));
      // console.log(this.store.state.tasks.filter((task) => task.id == e.target.getAttribute("data-task-id"))[0]);
      
      new EditModal(modalContainer,this.store,undefined,this.store.state.tasks.filter((task) => task.id == e.target.getAttribute("data-task-id"))[0]);
    });

    this.container.addEventListener('dblclick', (e) => {
      const card = e.target.closest('.kanban-card');
      if (!card) return;
 
      const taskId = card.dataset.taskId;
      if (confirm('Are you sure you want to delete this task?')) {
        this.store.dispatch({
          type: ACTIONS.DELETE_TASK,
          payload: { taskId }
        });
      }
    });
  }
}