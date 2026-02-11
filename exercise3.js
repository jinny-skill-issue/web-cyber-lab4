function greetUser() {
  const d = new Date();
  const hour = d.getHours();
  
  if (hour < 12) {
    return "Good Morning";
  } else if (hour < 18) {
    return "Good Afternoon";
  } else {
    return "Good Evening";
  }
}

console.log(greetUser());