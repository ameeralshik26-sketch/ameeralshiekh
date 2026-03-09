/* Preloader */
window.addEventListener('load', () => {
    document.getElementById('preloader').style.display = 'none';
});

/* Hamburger menu */
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');
hamburger.onclick = () => navLinks.classList.toggle('show');

/* Simple Alert for Form */
function sendMessage() {
    alert("شكراً لتواصلك معنا! سنقوم بالرد عليك في أقرب وقت ممكن لترتيب إقامة كلبك في هونغ كونغ.");
    return false; // لمنع إعادة تحميل الصفحة
}
