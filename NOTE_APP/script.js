const  notesContainer = document.querySelector(".notes-container");
const createBtn = document.querySelector(".btn");
let notes = document.querySelectorAll(".input-box");


function showNotes(){
    notesContainer.innerHTML = localStorage.getItem("notes");
}

showNotes();

function updateStorage(){
    localStorage.setItem("notes",notesContainer.innerHTML);
}

createBtn.addEventListener("click", ()=>{

    let inputBox = document.createElement("p");
    const h6= document.createElement("h6");
    inputBox.className ="input-box";
    inputBox.setAttribute("contenteditable","true");
    // img.scr = "c:\Users\Lenova\OneDrive\Desktop\js project imp\NOTE_APP\notes.pngs";
    // img.alt= "D";
    h6.textContent = "\u274c"
    notesContainer.appendChild(inputBox).appendChild(h6);
})

notesContainer.addEventListener("click",function(e){
    if(e.target.tagName === "H6"){
        e.target.parentElement.remove();
        updateStorage();
    }
//     else if (e.target.tagName === "P"){
//         notes = document.querySelectorAll(".input-box")
//         notes.forEach(nt => {
//             nt.onkeyup = function(){
//                 updateStorage();

//             }
//         })
//     }
 })