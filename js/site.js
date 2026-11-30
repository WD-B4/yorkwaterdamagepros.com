(function(){var t=document.querySelector('.menutoggle'),n=document.getElementById('navlinks');if(!t||!n)return;
var mq=window.matchMedia('(max-width:900px)');
t.addEventListener('click',function(){var o=n.classList.toggle('open');t.setAttribute('aria-expanded',o?'true':'false')});
n.querySelectorAll('.navbtn').forEach(function(b){b.addEventListener('click',function(e){var li=b.parentNode;var o=li.classList.toggle('open');b.setAttribute('aria-expanded',o?'true':'false')})});
document.addEventListener('click',function(e){if(!mq.matches&&!n.contains(e.target)){n.querySelectorAll('.has-drop.open').forEach(function(li){li.classList.remove('open')})}});
})();
