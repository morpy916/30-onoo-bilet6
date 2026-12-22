const menu=[
    {id:1, ner:"buuz", angilal:"undsen", une:1200, tailbar:"mahan buuz"},
    {id:2, ner:"tsuivan", angilal:"undsen", une:9500, tailbar:"geriin guriltai"},
    {id:3, ner:"huushuur", angilal:"undsen", une:2500, tailbar:"honinii mahtai"},
    {id:4, ner:"nogoon salad", angilal:"salad", une:600, tailbar:"shine nogoo"},
    {id:5, ner:"ceasar salad", angilal:"salad", une:8500, tailbar:"tahia, byslag"},
    {id:6, ner:"suutei tsai", angilal:"undaa", une:1500, tailbar:"monogol tsai"},
    {id:7, ner:"chatsarganii shuus", angilal:"undaa", une:3500, tailbar:"baigaliin"},
    {id:8, ner:"boortsog", angilal:"zuush", une:2000, tailbar:"shine sharsan"},
    {id:9, ner:"byluu", angilal:"zuush", une:5500, tailbar:"zugiin baltai"}
];
const sectionCenter = document.querySelector(".section-center");
const btnContainer = document.querySelector(".btn-container");
// display all items when page loads
window.addEventListener("DOMContentLoaded", function () {
  diplayMenuItems(menu);
  displayMenuButtons();
});

function diplayMenuItems(menuItems) {
  let displayMenu = menuItems.map(function (item) {
    return `<article class="menu-item">
          <div class="item-info">
            <header>
              <h4>${item.ner}</h4>
              <h4 class="une">${item.une}</h4>
            </header>
            <p class="item-text">
              ${item.tailbar}
            </p>
          </div>
        </article>`;
  });
  displayMenu = displayMenu.join("");

  sectionCenter.innerHTML = displayMenu;
}
function displayMenuButtons() {
  const categories = menu.reduce(
    function (values, item) {
      if (!values.includes(item.angilal)) {
        values.push(item.angilal);
      }
      return values;
    },
    ["all"]
  );
  const categoryBtns = categories
    .map(function (angilal) {
      return `<button type="button" class="filter-btn" data-id=${angilal}>
          ${angilal}
        </button>`;
    })
    .join("");

  btnContainer.innerHTML = categoryBtns;
  const filterBtns = btnContainer.querySelectorAll(".filter-btn");
  console.log(filterBtns);

  filterBtns.forEach(function (btn) {
    btn.addEventListener("click", function (e) {
      // console.log(e.currentTarget.dataset);
      const category = e.currentTarget.dataset.id;
      const menuCategory = menu.filter(function (menuItem) {
        // console.log(menuItem.category);
        if (menuItem.angilal === category) {
          return menuItem;
        }
      });
      if (category === "all") {
        diplayMenuItems(menu);
      } else {
        diplayMenuItems(menuCategory);
      }
    });
  });
}