//buscando elementos com DOM

//entrada de tarefa
const taskInput = document.getElementById('taskInput')
const addTaskBtn = document.getElementById('addTaskBtn')
const taskList = document.getElementById('tasklist')

console.log(taskInput, addTaskBtn, taskList);

//essa variavel vai armazenar todas as tarefas 
let task = []

// task.push('Estudando JS')
console.log(task);

// //capturando o click do botão 

// addTaskBtn.addEventListener('click', () => {
//     console.log('botão clicado')

// })

//ler o valor do input(ENTRADA DE TAREFA)
addTaskBtn.addEventListener('click', () => {
    //forma01
    const tasktext = taskInput.value.trim();

    if (tasktext === '') {
        alert('Digite uma tarefa')
        return;
    }
    task.push(tasktext);
    // chamar o render (ver) das tarefas
    taskInput.value = '';
    renderTask();


});

//função para aparecer as tarefas na tela 
function renderTask() {
    taskList.innerHTML = '';

    task.forEach((task, index) => {
        const li = document.createElement('li')
        li.textContent = task;

        // Criando botão para excluir a tarefa com JS
        const deleteBtn = document.createElement('button')
        deleteBtn.textContent = 'excluir';

        deleteBtn.addEventListener('click', () => {
            removeTask(index);
        })

        // Criando botão para concluir a tarefa com JS
        const concluirBtn = document.createElement('button')
        concluirBtn.textContent = 'concluir';

        concluirBtn.addEventListener('click', () => {
            
        })

        li.appendChild(concluirBtn);
        li.appendChild(deleteBtn);
        taskList.appendChild(li);

    });
}
function removeTask(index) {
    //vai no array(lista de tarefas) e remove a tarefa 
    task.splice(index, 1);
    //depois mostra a lista, mas 
    //sem a tarefa que foi removida
    renderTask();
}