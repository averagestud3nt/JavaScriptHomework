import "./card.css";
 
export function createCardElement(task) {
  if (task.isHighlighted) {
    return `
      <div class="kanban-card" draggable="true" data-task-id="${task.id}" title="Double click to delete">
        <h4 class="card-title"><i>${escapeHTML(task.title)}</i></h4>
        ${task.description ? `<p class="card-description">${escapeHTML(task.description)}</p>` : ""}
        <button class="edit-button" id="editButton" data-task-id="${task.id}">Edit</button>
      </div>
    `;
  }
  return `
    <div class="kanban-card" draggable="true" data-task-id="${task.id}" title="Double click to delete">
      <h4 class="card-title">${escapeHTML(task.title)}</h4>
      ${task.description ? `<p class="card-description">${escapeHTML(task.description)}</p>` : ""}
      <button class="edit-button" id="editButton" data-task-id="${task.id}">Edit</button>
    </div>
  `;
}
 
// Допоміжна функція захисту від XSS-ін'єкцій під час введення тексту користувачем
function escapeHTML(str) {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}