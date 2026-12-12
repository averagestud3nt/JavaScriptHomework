import { Component } from "../../core/Component.js";
import { ACTIONS } from "../../store/actions.js";
import "./../Modal/modal.css"

export class EditModal extends Component {
  constructor(container, store, onClose, task) {
    super(container, store);
    this.onClose = onClose;
    console.log(task.title);
    
    this.render(task);
    this.initEventListeners(task);
  }

  render(task)
  {
    const state = this.store.getState()

    this.container.innerHTML = `
        <div class="modal-backdrop" id="modalBackdrop">
            <div class="modal-content">
                <div class="modal-header">
                    <h3 class="modal-title">Edit Task</h3>
                    <button class="modal-close-btn" id="closeModalBtn">&times;</button>
                </div>
            
                <form id="taskForm">
                    <div class="form-group">
                    <label class="form-label" for="taskTitle">New Task Title</label>
                    <input type="text" id="taskTitle" class="form-input" placeholder="Enter task title..." value="${escapeHTML(task.title)}" required autocomplete="off">
                    </div>
        
                    <div class="form-group">
                    <label class="form-label" for="taskDescription">New Description</label>
                    <textarea id="taskDescription" class="form-textarea" placeholder="Enter task description...">${escapeHTML(task.description)}</textarea>
                    </div>

                    <div class="modal-footer">
                    <button type="button" class="btn btn-secondary" id="cancelBtn">Cancel</button>
                    <button type="submit" class="btn btn-primary">Apply changes</button>
                    </div>
                </form>
            </div>
        </div>
    `;
  }
   
  initEventListeners(task)
  {
    const backdrop = document.getElementById("modalBackdrop");
    const closeBtn = document.getElementById("closeModalBtn");
    const cancelBtn = document.getElementById("cancelBtn");
    const form = document.getElementById("taskForm");

    // Закриття на кліку на хрестик, кнопку скасування або підкладку
    const closeModal = () => this.destroy();

    closeBtn.addEventListener("click", closeModal);
    cancelBtn.addEventListener("click", closeModal);
    backdrop.addEventListener("click", (e) => {
      if (e.target === backdrop) closeModal();
    });

    form.addEventListener("submit", (e) => {
      e.preventDefault();
 
      const title = document.getElementById("taskTitle").value.trim();
      const description = document
        .getElementById("taskDescription")
        .value.trim();
 
      if (!title) return;
 
      
      task.title = title;
      task.description = description;

      closeModal();
      if (this.onClose) this.onClose();

      this.store.dispatch({
        type: ACTIONS.UPDATE_TASK,
        payload: task,
      });
    });
  };

}

function escapeHTML(str) {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}