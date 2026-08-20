// ==========================================
// STUDY PLANNER
// ==========================================


// ---------- HTML Elements ----------

const progressText =
    document.querySelector("#progressPercentage");

const progressBar =
    document.querySelector("#mainProgress");

const progressMessage =
    document.querySelector("#progressMessage");

const tasksContainer =
    document.querySelector("#tasksContainer");

const addTaskButton =
    document.querySelector("#addTaskButton");

const taskNameInput =
    document.querySelector("#taskName");

const taskSubjectSelect =
    document.querySelector("#taskSubject");

const taskDateInput =
    document.querySelector("#taskDate");

const studentNameInput =
    document.querySelector("#studentName");

const saveNameButton =
    document.querySelector("#saveNameButton");

const welcomeMessage =
    document.querySelector("#welcomeMessage");

const subjectNameInput =
    document.querySelector("#subjectName");

const addSubjectButton =
    document.querySelector("#addSubjectButton");

const subjectsContainer =
    document.querySelector("#subjectsContainer");


// ==========================================
// STUDENT NAME
// ==========================================


const savedStudentName =
    localStorage.getItem("studentName");


if (savedStudentName) {

    studentNameInput.value =
        savedStudentName;

    welcomeMessage.textContent =
        "Welcome, " +
        savedStudentName +
        " 🌱";

}


saveNameButton.addEventListener(
    "click",
    function () {

        const name =
            studentNameInput.value.trim();


        if (name === "") {

            alert("Please enter your name.");

            return;

        }


        localStorage.setItem(
            "studentName",
            name
        );


        welcomeMessage.textContent =
            "Welcome, " +
            name +
            " 🌱";

    }
);


// ==========================================
// SUBJECTS
// ==========================================


let subjects =
    JSON.parse(
        localStorage.getItem("studySubjects")
    ) || [];


// Save subjects

function saveSubjects() {

    localStorage.setItem(
        "studySubjects",
        JSON.stringify(subjects)
    );

}


// Display subjects

function displaySubjects() {

    subjectsContainer.innerHTML = "";


    if (subjects.length === 0) {

        subjectsContainer.innerHTML = `

            <div class="empty-state">

                🌱

                <br><br>

                Your learning space is empty.

                <br>

                Add your first subject above.

            </div>

        `;

    }


    subjects.forEach(
        function (subject, index) {


            const subjectElement =
                document.createElement("div");


            subjectElement.className =
                "subject";


            subjectElement.innerHTML = `

                <h3></h3>

                <p class="subject-progress">
                    0% completed
                </p>

                <div class="subject-progress-bar">

                    <div class="subject-progress-fill">
                    </div>

                </div>

                <button class="delete-subject">
                    🗑️
                </button>

            `;


            const title =
                subjectElement.querySelector("h3");


            const progressTextElement =
                subjectElement.querySelector(
                    ".subject-progress"
                );


            const progressFill =
                subjectElement.querySelector(
                    ".subject-progress-fill"
                );


            const deleteButton =
                subjectElement.querySelector(
                    ".delete-subject"
                );


            title.textContent =
                subject;


            // Calculate subject progress

            const subjectTasks =
                tasks.filter(
                    function (task) {

                        return task.subject === subject;

                    }
                );


            const completedSubjectTasks =
                subjectTasks.filter(
                    function (task) {

                        return task.completed;

                    }
                );


            let subjectPercentage = 0;


            if (subjectTasks.length > 0) {

                subjectPercentage =
                    Math.round(
                        (
                            completedSubjectTasks.length /
                            subjectTasks.length
                        ) * 100
                    );

            }


            progressTextElement.textContent =
                subjectPercentage +
                "% completed";


            progressFill.style.width =
                subjectPercentage +
                "%";


            // Delete subject

            deleteButton.addEventListener(
                "click",
                function () {


                    const confirmed =
                        confirm(
                            "Delete " +
                            subject +
                            "?"
                        );


                    if (!confirmed) {

                        return;

                    }


                    subjects.splice(
                        index,
                        1
                    );


                    // Remove tasks belonging
                    // to this subject

                    tasks =
                        tasks.filter(
                            function (task) {

                                return task.subject !== subject;

                            }
                        );


                    saveSubjects();

                    saveTasks();

                    updateSubjectDropdown();

                    displaySubjects();

                    displayTasks();

                }
            );


            subjectsContainer.appendChild(
                subjectElement
            );

        }
    );

}


// ==========================================
// SUBJECT DROPDOWN
// ==========================================


function updateSubjectDropdown() {

    taskSubjectSelect.innerHTML = `

        <option value="">
            Choose a subject
        </option>

    `;


    subjects.forEach(
        function (subject) {

            const option =
                document.createElement("option");


            option.value =
                subject;


            option.textContent =
                subject;


            taskSubjectSelect.appendChild(
                option
            );

        }
    );

}


// ==========================================
// ADD SUBJECT
// ==========================================


addSubjectButton.addEventListener(
    "click",
    function () {


        const subjectName =
            subjectNameInput.value.trim();


        if (subjectName === "") {

            alert(
                "Please enter a subject name."
            );

            return;

        }


        // Prevent duplicates

        const exists =
            subjects.some(
                function (subject) {

                    return (
                        subject.toLowerCase() ===
                        subjectName.toLowerCase()
                    );

                }
            );


        if (exists) {

            alert(
                "This subject already exists."
            );

            return;

        }


        // Add subject

        subjects.push(
            subjectName
        );


        saveSubjects();


        subjectNameInput.value = "";


        updateSubjectDropdown();

        displaySubjects();

    }
);


// ==========================================
// TASKS
// ==========================================


let tasks =
    JSON.parse(
        localStorage.getItem("studyTasks")
    ) || [];


// Save tasks

function saveTasks() {

    localStorage.setItem(
        "studyTasks",
        JSON.stringify(tasks)
    );

}


// ==========================================
// UPDATE OVERALL PROGRESS
// ==========================================


function updateProgress() {

    const totalTasks =
        tasks.length;


    const completedTasks =
        tasks.filter(
            function (task) {

                return task.completed;

            }
        ).length;


    let percentage = 0;


    if (totalTasks > 0) {

        percentage =
            Math.round(
                (
                    completedTasks /
                    totalTasks
                ) * 100
            );

    }


    progressText.textContent =
        percentage + "%";


    progressBar.style.width =
        percentage + "%";


    // Progress message

    if (totalTasks === 0) {

        progressMessage.textContent =
            "A peaceful day starts with one task.";

    }

    else if (percentage === 100) {

        progressMessage.textContent =
            "Beautiful work. You completed everything today. 🌿";

    }

    else if (percentage >= 70) {

        progressMessage.textContent =
            "You're doing wonderfully. Keep your rhythm.";

    }

    else if (percentage >= 30) {

        progressMessage.textContent =
            "Good progress. One more step at a time.";

    }

    else {

        progressMessage.textContent =
            "Start gently. One completed task is enough.";

    }

}


// ==========================================
// DISPLAY TASKS
// ==========================================


function displayTasks() {

    tasksContainer.innerHTML = "";


    if (tasks.length === 0) {

        tasksContainer.innerHTML = `

            <div class="empty-state">

                ☁️

                <br><br>

                No study tasks yet.

                <br>

                Add something meaningful to your plan.

            </div>

        `;

    }


    tasks.forEach(
        function (task, index) {


            const taskElement =
                document.createElement("div");


            taskElement.className =
                "task";


            taskElement.innerHTML = `

                <input type="checkbox">

                <div class="task-info">

                    <span class="task-name"></span>

                    <div class="task-details">

                        <span class="task-subject">
                        </span>

                        <span class="task-date">
                        </span>

                    </div>

                </div>

                <button class="delete-button">
                    🗑️
                </button>

            `;


            const checkbox =
                taskElement.querySelector(
                    "input"
                );


            const taskName =
                taskElement.querySelector(
                    ".task-name"
                );


            const subjectElement =
                taskElement.querySelector(
                    ".task-subject"
                );


            const dateElement =
                taskElement.querySelector(
                    ".task-date"
                );


            const deleteButton =
                taskElement.querySelector(
                    ".delete-button"
                );


            taskName.textContent =
                task.name;


            checkbox.checked =
                task.completed;


            // Subject

            if (task.subject) {

                subjectElement.textContent =
                    "• " + task.subject;

            } else {

                subjectElement.textContent =
                    "• No subject";

            }


            // Due date

            if (task.date) {

                const today =
                    new Date()
                        .toISOString()
                        .split("T")[0];


                if (
                    task.date < today &&
                    !task.completed
                ) {

                    dateElement.textContent =
                        "Overdue";

                    dateElement.className =
                        "task-date overdue";

                } else {

                    dateElement.textContent =
                        "Due: " +
                        task.date;

                }

            }


            // Completed task

            if (task.completed) {

                taskName.style.textDecoration =
                    "line-through";

                taskName.style.opacity =
                    "0.55";

            }


            // Checkbox

            checkbox.addEventListener(
                "change",
                function () {


                    task.completed =
                        checkbox.checked;


                    if (task.completed) {

                        taskName.style.textDecoration =
                            "line-through";

                        taskName.style.opacity =
                            "0.55";

                    } else {

                        taskName.style.textDecoration =
                            "none";

                        taskName.style.opacity =
                            "1";

                    }


                    saveTasks();

                    updateProgress();

                    displaySubjects();

                }
            );


            // Delete task

            deleteButton.addEventListener(
                "click",
                function () {


                    tasks.splice(
                        index,
                        1
                    );


                    saveTasks();

                    displayTasks();

                    displaySubjects();

                }
            );


            tasksContainer.appendChild(
                taskElement
            );

        }
    );


    updateProgress();

}


// ==========================================
// ADD TASK
// ==========================================


addTaskButton.addEventListener(
    "click",
    function () {


        const name =
            taskNameInput.value.trim();


        const subject =
            taskSubjectSelect.value;


        const date =
            taskDateInput.value;


        // Validate task

        if (name === "") {

            alert(
                "Please enter a task."
            );

            return;

        }


        // Validate subject

        if (subject === "") {

            alert(
                "Please choose a subject."
            );

            return;

        }


        // Create task

        tasks.push({

            name: name,

            subject: subject,

            date: date,

            completed: false

        });


        // Save

        saveTasks();


        // Clear form

        taskNameInput.value = "";

        taskSubjectSelect.value = "";

        taskDateInput.value = "";


        // Refresh

        displayTasks();

        displaySubjects();

    }
);


// ==========================================
// START APPLICATION
// ==========================================


updateSubjectDropdown();

displaySubjects();

displayTasks();