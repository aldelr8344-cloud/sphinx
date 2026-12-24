function handleLogin() {
  const username = document.getElementById('username').value.trim();
  const password = document.getElementById('password').value.trim();
  const usertype = document.querySelector('input[name="usertype"]:checked').value;

  const validUsers = {
    'admin': '1234',
    '52510147': '1234',
    'student': '52510147'
  };

  if (validUsers[username] && validUsers[username] === password) {
    sessionStorage.setItem('loggedIn', 'true');
    sessionStorage.setItem('username', username);
    sessionStorage.setItem('usertype', usertype);
    window.location.href = 'dashboard.html';
  } else {
    alert('Incorrect username or password.\nTry: admin / 1234');
  }
}

document.addEventListener('DOMContentLoaded', () => {
  document.getElementById('password').addEventListener('keypress', (e) => {
    if (e.key === 'Enter') handleLogin();
  });
  document.getElementById('username').addEventListener('keypress', (e) => {
    if (e.key === 'Enter') document.getElementById('password').focus();
  });
});
