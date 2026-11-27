const events = document.querySelectorAll(".event-item");
function updateEvent(index, label, username) {
    events[index].textContent = label + " // " + 
username;
    events[index].classList.add("event-flash");
  
  setTimeout(function() {
    
    events[index].classList.remove("event-flash");
}, 1500);
}
updateEvent(0, "NEW FOLLOWER", "NYRA666");
updateEvent(1, "NEW SUB", "KING123");
setTimeout(function() {
    updateEvent(0, "NEW FOLLOWER", "DARKKING");
}, 5000);
setTimeout(function() {
    updateEvent(1, "NEW SUB", "NYRA_PRIME");
}, 10000);