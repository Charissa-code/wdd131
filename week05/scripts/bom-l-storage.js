const input = document.querySelector("#favchap");
const button = document.querySelector("button");
const list = document.querySelector("ul");

let chaptersArray = getChapterList() || [];

chaptersArray.forEach(chapter => {
  displayList(chapter)
});

button.addEventListener("click", () => {
  if (input.value != "") { //make sure the input is not empty
    displayList(input.value); //call the function  that outputs the submitted chapter
    chaptersArray.push(input.value); //add the chapter to the chaptersArray
    setChapterList(); //update the localStorage with the new array
    input.value = ""; //clear the input
    input.focus(); //set the focus back to the input
  }
});                                


function displayList(item) {
  let li = document.createElement("li");
  let deleteButton = document.createElement("button");
  li.textContent = item; //not the use of the displayList parameter 'item'
  deleteButton.textContent = "❌";
  deleteButton.classList.add("delete"); // the references the CSS rule .delete{width:fit-content;} to size the delete button
  li.append(deleteButton);
  list.append(li);
  deleteButton.addEventListener("click", function () {
    list.removeChild(li);
    deleteChapter(li.textContent); // not this new funtion that is needed to remove the chapter from the array and localStorage.
    input.focus(); //set the focus back to the input
  });
}

function setChapterList() {
  localStorage.setItem("myFavBOMList", JSON.stringify(chaptersArray));
}

function getChapterList() {
  return JSON.parse(localStorage.getItem("myFavBOMList"));
}

function deleteChapter(chapter) {
  chapter = chapter.slice(0, chapter.length - 1); // this slices off the last character "X"
  chaptersArray = chaptersArray.filter((item) => item !== chapter);
  setChapterList();
}
  



