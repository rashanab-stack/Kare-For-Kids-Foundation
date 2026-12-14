document.getElementById('signupForm').addEventListener('submit', function(e) {
  e.preventDefault(); // Stops the page from refreshing
  
  const name = document.getElementById('name').value;
  const message = document.getElementById('message');
  
  // Simulate account creation
  message.style.color = "green";
  message.textContent = `Welcome to the family, ${name}! Your account has been created.`;
  
  // Clear the form
  document.getElementById('signupForm').reset();
});