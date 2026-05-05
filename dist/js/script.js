function createPopup(popupId, buttonId){
  let popupNode = document.querySelector(popupId);
  let overlay = popupNode.querySelector(".overlay");
  let closebtn = popupNode.querySelector(".close-btn");
  let buttonNode = document.querySelector(buttonId);
  
  function openPopup(){
    popupNode.classList.add("activate");
  }

  function closePopup(){
    popupNode.classList.remove("activate");
  }
  
  overlay.addEventListener("click", closePopup);
  closebtn.addEventListener("click", closePopup);
  buttonNode.addEventListener("click", openPopup);
}

// Create popups for all programming languages
createPopup("#popup", "#open-popup");
createPopup("#popup-java", "#open-popup-java");
createPopup("#popup-cpp", "#open-popup-cpp");
createPopup("#popup-dart", "#open-popup-dart");