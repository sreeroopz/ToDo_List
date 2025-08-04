const form = document.getElementById('form');
const input = document.getElementById('input');
const todosUL = document.getElementById('todos');

const todos = JSON.parse(localStorage.getItem('todos'))

if (todos) {
    todos.forEach(todo => addToDo(todo))
}


form.addEventListener('submit', (e) =>  {
    e.preventDefault()

    addToDo()
})


function addToDo(todo) {
    let todoText = input.value;

    if (todo) {
        todoText = todo.text;
    }

    if(todoText){
        const todoEl = document.createElement('li');
        if (todo && todo.completed) {
            todoEl.classList.add('completed')
        }

        todoEl.innerText = todoText


        todoEl.addEventListener('click', () => {
            todoEl.classList.toggle('completed')
            updateLS()
        })

        todoEl.addEventListener('contextmenu', (e) => {
            e.preventDefault()
            todoEl.remove()
            updateLS()
        })

        todoEl.addEventListener('dblclick', () => {
    todoEl.setAttribute('contenteditable', 'true');
    todoEl.focus();

    todoEl.style.outline = '1px solid #b983e2';

    todoEl.addEventListener('blur', () => {
        todoEl.removeAttribute('contenteditable');
        todoEl.style.outline = 'none';

        if (todoEl.innerText.trim() === "") {
            todoEl.remove();
        }

        updateLS();
    });

    todoEl.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
            e.preventDefault(); 
            todoEl.blur();
        }
    });
});




        todosUL.appendChild(todoEl)

        input.value = ''

        updateLS()

    }

}


function updateLS() {
    toosEls = document.querySelectorAll('li')
    const todos = []
    toosEls.forEach(toosEl => {
        todos.push({
            text: toosEl.innerText,
            completed: toosEl.classList.contains('completed')
        })
    })

    localStorage.setItem('todos', JSON.stringify(todos))    
}

const toggleBtn = document.getElementById('toggle-theme');
toggleBtn.addEventListener('click', () => {
    document.body.classList.toggle('dark');
});

const searchInput = document.getElementById('search');

searchInput.addEventListener('input', () => {
    const search = searchInput.value.toLowerCase();
    document.querySelectorAll('li').forEach(todoEl => {
        const visible = todoEl.innerText.toLowerCase().includes(search);
        todoEl.style.display = visible ? "block" : "none";
    });
});


