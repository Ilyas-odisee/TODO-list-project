let taskBeingEdited = null;

function showForm() {
    const buttonAddTask = document.getElementById('btn_add');
    if (buttonAddTask) {
        const formulier = document.getElementById('formulier');
        const btn_creer_tache = document.getElementById('btn_creer_tache');

        buttonAddTask.addEventListener('click', () => {
            formulier.style.display = "block";
            taskBeingEdited = null;
            btn_creer_tache.textContent = "Créer tâche"; // Réinitialiser le texte du bouton
        });
    }
}

function formHandler() {
    const btn_creer_tache = document.getElementById('btn_creer_tache');

    if (btn_creer_tache) {
        btn_creer_tache.addEventListener("click", (e) => {
            e.preventDefault();

            const ul = document.getElementById('ul_todo');
            const tasktitle = document.getElementById('taskTitle');
            const checkedRadio = document.querySelector('input[name="category"]:checked');

            if (!checkedRadio || tasktitle.value.trim() === "") return;

            const checkedValue = checkedRadio.value;

            // MODE ÉDITION
            if (taskBeingEdited) {
                const span = taskBeingEdited.querySelector('.span');
                const categorySpan = taskBeingEdited.querySelector('.new-checkbox');
                const checkboxInput = taskBeingEdited.querySelector('.checkbox');

                span.textContent = " " + tasktitle.value + " ";
                categorySpan.textContent = checkedValue;
                checkboxInput.value = tasktitle.value;

                taskBeingEdited = null;
                btn_creer_tache.textContent = "Créer tâche"; // On remet le texte du bouton
            } 
            // MODE CRÉATION
            else {
                const li = document.createElement('li');
                li.classList.add('li-todoList');

                const input = document.createElement('input');
                input.type = 'checkbox';
                input.classList.add('checkbox');
                input.value = tasktitle.value;
                input.addEventListener('change', () => {
                    finishTaskHandler(input);
                });

                const span = document.createElement('span');
                span.textContent = " " + tasktitle.value + " ";
                span.classList.add('span');

                const newCheckbox = document.createElement('span');
                newCheckbox.classList.add('new-checkbox');
                newCheckbox.textContent = checkedValue;

                const edit_icon = document.createElement('span');
                edit_icon.classList.add('material-symbols-outlined');
                edit_icon.textContent = 'edit_square';
                edit_icon.addEventListener('click', () => {
                    const formulier = document.getElementById('formulier');
                    const tasktitleInput = document.getElementById('taskTitle');

                    tasktitleInput.value = span.textContent.trim();
                    const radioToCheck = document.querySelector(`input[name="category"][value="${newCheckbox.textContent}"]`);
                    if (radioToCheck) radioToCheck.checked = true;

                    taskBeingEdited = li;
                    btn_creer_tache.textContent = "Mettre à jour"; // On change le texte du bouton
                    formulier.style.display = "block";
                });

                const delete_icon = document.createElement('span');
                delete_icon.classList.add('material-symbols-outlined');
                delete_icon.textContent = 'delete';
                delete_icon.addEventListener('click', () => {
                    ul.removeChild(li);
                });

                li.appendChild(input);
                li.appendChild(span);
                li.appendChild(newCheckbox);
                li.appendChild(edit_icon);
                li.appendChild(delete_icon);
                ul.appendChild(li);
            }

            // Reset formulaire
            document.getElementById('formulier').style.display = "none";
            tasktitle.value = "";
            document.querySelectorAll('input[name="category"]:checked').forEach(el => el.checked = false);
        });
    }
}

function finishTaskHandler(checkbox) {
    if (checkbox.checked) {
        console.log(`${checkbox.value}`);
    }
}

showForm();
formHandler();
