let cards = document.querySelectorAll(".card");


cards.forEach(card=>{
  card.addEventListener("click", function(c){
cards.forEach(c => c.classList.remove("card1","active"));
    
   
    this.classList.toggle("active");
})
}
  
)