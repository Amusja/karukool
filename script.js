const translations = {
};



  function showTab(tabId) {
    document.querySelectorAll('.tab-content').forEach(el => el.classList.add('hidden'));
    document.getElementById(tabId).classList.remove('hidden');
  }


function toggleMenu(id) {
  const menu = document.getElementById(id);
  menu.classList.toggle("hidden");
}

function toggleMenu(id) {
  const menus = document.querySelectorAll('.menu');
  menus.forEach(menu => {
    if (menu.id !== id) {
      menu.classList.add('hidden'); // Закрываем другие
    }
  });

  const currentMenu = document.getElementById(id);
  currentMenu.classList.toggle('hidden'); // Показываем/скрываем нужное
}


  window.addEventListener("scroll", function () {
    const subNavbar = document.querySelector(".sub-navbar");
    if (window.scrollY > 100) {
      subNavbar.classList.add("sticky");
    } else {
      subNavbar.classList.remove("sticky");
    }
  });


function toggleLang(lang) {
  if (!translations[lang]) return;
  document.querySelectorAll("*").forEach(el => {
    const text = el.textContent.trim();
    if (translations[lang][text]) {
      el.textContent = translations[lang][text];
    }
  });
}
