
document.getElementById('searchBtn').addEventListener('click', function(){
  const q = document.getElementById('searchInput').value.trim();
  if(!q) return alert('Please type a search query');
  alert('Searching for: ' + q + '\n(Example page — replace with your search logic.)');
});

document.getElementById('joinBtn').addEventListener('click', function(){
  alert('Thanks for your interest! This is a demo button.');
});

document.getElementById('loginForm').addEventListener('submit', function(e){
  e.preventDefault();
  const email = document.getElementById('email').value.trim();
  const pass = document.getElementById('password').value.trim();
  if(!email || !pass){
    alert('Please enter both email and password (demo).');
    return;
  }

  if(pass.length < 4){
    alert('Password too short (demo).');
    return;
  }
  alert('Login successful (demo). Email: ' + email);
});
