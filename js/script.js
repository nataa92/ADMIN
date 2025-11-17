// Cek login status, redirect ke login jika belum login
if (!sessionStorage.getItem('loggedIn')) {
    window.location.href = '../login.html';
}
