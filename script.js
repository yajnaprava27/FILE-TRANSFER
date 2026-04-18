function connectFTP() {
    const host = document.getElementById("host").value;
    const user = document.getElementById("username").value;

    alert(`Connecting to ${host} as ${user}... (Demo Only)`);

    // Simulated file list
    const files = ["file1.txt", "image.png", "document.pdf"];
    displayFiles(files);
}

function uploadFile() {
    const fileInput = document.getElementById("fileInput");

    if (fileInput.files.length === 0) {
        alert("Please select a file!");
        return;
    }

    const fileName = fileInput.files[0].name;
    alert(`Uploading ${fileName}... (Demo Only)`);

    // Add to UI
    const list = document.getElementById("files");
    const li = document.createElement("li");
    li.textContent = fileName;
    list.appendChild(li);
}

function displayFiles(files) {
    const list = document.getElementById("files");
    list.innerHTML = "";

    files.forEach(file => {
        const li = document.createElement("li");
        li.textContent = file;
        list.appendChild(li);
    });
}