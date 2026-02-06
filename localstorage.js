// ================================
// BUSCANDO ELEMENTOS DO DOM
// ================================

// entrada de tarefa
const taskInput = document.getElementById('taskInput');

// botão de adicionar tarefa
const addTaskBtn = document.getElementById('addTaskBtn');

// lista de tarefas
const taskList = document.getElementById('taskList');

console.log(taskInput, addTaskBtn, taskList);

// essa variável vai armazenar todas as tarefas
let tasks = [];

// ================================
// LOCAL STORAGE
// ================================

// Função para SALVAR as tarefas no navegador
function saveTasks() {
    // Converte o array em texto (JSON)
    localStorage.setItem('tasks', JSON.stringify(tasks));
}

// Função para CARREGAR as tarefas salvas
function loadTasks() {
    // Busca as tarefas salvas
    const storedTasks = localStorage.getItem('tasks');

    // Se existir algo salvo
    if (storedTasks) {
        // Converte o texto de volta para array
        tasks = JSON.parse(storedTasks);
        
        // Verifica se há tarefas antigas (strings) e converte para o novo formato
        tasks = tasks.map(task => {
            if (typeof task === 'string') {
                return { text: task, completed: false };
            }
            return task;
        });
    }
}

// Carrega as tarefas assim que a página abre
loadTasks();

// ================================
// EVENTO DE CLIQUE (ADICIONAR)
// ================================

// Ler o valor do input (ENTRADA da tarefa)
addTaskBtn.addEventListener('click', () => {

    // Remove espaços extras antes/depois do texto
    const taskText = taskInput.value.trim();

    // Validação: não permitir tarefa vazia
    if (taskText === '') {
        alert('Digite uma tarefa!');
        return;
    }

    // Adiciona a tarefa no array como objeto com propriedade 'completed'
    tasks.push({ text: taskText, completed: false });

    // Salva no LocalStorage
    saveTasks();

    // Limpa o input
    taskInput.value = '';

    // Atualiza a lista na tela
    renderTasks();
});

// ================================
// FUNÇÃO DE RENDERIZAÇÃO
// ================================

// Função para mostrar as tarefas na tela
function renderTasks() {

    // Limpa a lista antes de renderizar
    taskList.innerHTML = '';

    // Percorre o array de tarefas
    tasks.forEach((task, index) => {

        const li = document.createElement('li');
        
        // Cria um span para o texto da tarefa
        const taskText = document.createElement('span');
        taskText.textContent = task.text;
        li.appendChild(taskText);

        // Adiciona classe se a tarefa está concluída
        if (task.completed) {
            li.classList.add('completed');
        }

        // Criando o botão para concluir a tarefa
        const concluirBtn = document.createElement('button');
        concluirBtn.classList.add('concluir-btn');
        
        // Texto dinâmico: muda conforme o status
        concluirBtn.textContent = task.completed ? 'Desfazer' : 'Concluir';

        // Evento de clique para concluir
        concluirBtn.addEventListener('click', () => {
            toggleComplete(index);
        });

        // Criando o botão para excluir a tarefa
        const deleteBtn = document.createElement('button');
        deleteBtn.textContent = 'Excluir';
        deleteBtn.classList.add('excluir-btn');

        // Evento de clique para excluir
        deleteBtn.addEventListener('click', () => {
            removeTask(index);
        });

        // Container para os botões
        const buttonsContainer = document.createElement('div');
        buttonsContainer.style.display = 'flex';
        buttonsContainer.style.gap = '8px';
        buttonsContainer.appendChild(concluirBtn);
        buttonsContainer.appendChild(deleteBtn);

        li.appendChild(buttonsContainer);
        taskList.appendChild(li);
    });
}

// ================================
// MARCAR TAREFA COMO CONCLUÍDA
// ================================

function toggleComplete(index) {

    // Inverte o estado de conclusão
    tasks[index].completed = !tasks[index].completed;

    // Atualiza o LocalStorage
    saveTasks();

    // Atualiza a tela
    renderTasks();
}

// ================================
// REMOVER TAREFA
// ================================

function removeTask(index) {

    // Remove a tarefa do array
    tasks.splice(index, 1);

    // Atualiza o LocalStorage
    saveTasks();

    // Atualiza a tela
    renderTasks();
}

// Renderiza as tarefas carregadas do LocalStorage
renderTasks();