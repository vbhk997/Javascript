const taskinput = document.getElementById("input");
const addtaskbutton = document.getElementById("addtask");
const tasklist = document.getElementById("tasklist");

addtaskbutton.addEventListener("click", () => {
  const tasktext = taskinput.value.trim();

  if (tasktext === "") {
    return;
  }

  tasklist.innerHTML += '<li> <input type="checkbox">' + tasktext + '</li>';
  taskinput.value = "";
});
