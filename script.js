const classNames = {
  TODO_ITEM: 'todo-container',
  TODO_CHECKBOX: 'todo-checkbox',
  TODO_TEXT: 'todo-text',
  TODO_DELETE: 'todo-delete',
}

const list = document.getElementById('todo-list')
const itemCountSpan = document.getElementById('item-count')
const uncheckedCountSpan = document.getElementById('unchecked-count')
const todoInput = document.getElementById('todo-input')

let todos = []
let todoId = 1

function newTodo() {
  const text = todoInput.value.trim()
  if (text !== '') {
    const todo = {
      id: todoId++,
      text: text,
      completed: false
    }
    todos.push(todo)
    todoInput.value = '' // Очищаємо інпут
    render()
  }
}

todoInput.addEventListener('keypress', function(e) {
  if (e.key === 'Enter') {
    newTodo()
  }
})

function deleteTodo(id) {
  todos = todos.filter(todo => todo.id !== id)
  render()
}

function toggleTodo(id) {
  const todo = todos.find(todo => todo.id === id)
  if (todo) {
    todo.completed = !todo.completed
    render()
  }
}

function render() {
  list.innerHTML = ''
  
  todos.forEach(todo => {
    const li = document.createElement('li')
    li.className = classNames.TODO_ITEM
    
    const checkbox = document.createElement('input')
    checkbox.type = 'checkbox'
    checkbox.className = classNames.TODO_CHECKBOX
    checkbox.checked = todo.completed
    checkbox.onclick = () => toggleTodo(todo.id)
    
    const span = document.createElement('span')
    span.className = classNames.TODO_TEXT + (todo.completed ? ' completed' : '')
    span.textContent = todo.text
    
    const button = document.createElement('button')
    button.className = classNames.TODO_DELETE
    button.textContent = 'Delete'
    button.onclick = () => deleteTodo(todo.id)
    
    li.appendChild(checkbox)
    li.appendChild(span)
    li.appendChild(button)
    
    list.appendChild(li)
  })
  
  updateCounter()
}

function updateCounter() {
  const totalCount = todos.length
  const uncheckedCount = todos.filter(todo => !todo.completed).length
  
  itemCountSpan.textContent = totalCount
  uncheckedCountSpan.textContent = uncheckedCount
}

render()