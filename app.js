

const API_KEY = "54251385-6f7a6e7accba74a4972a9b1fa";

let page = 1;
const per_page = 50;

const listEl = document.querySelector(".bild");
const listBtn = document.querySelector(".btn");

function getPicturesApi() {
  return fetch(
    `https://pixabay.com/api/?key=${API_KEY}&editors_choice=true&page=${page}&per_page=${per_page}`
  ).then(res => res.json());
}


getPicturesApi().then(res => {
  createImages(res.hits);

  if (res.hits.length < per_page) {
    listBtn.style.display = "none";
  }
});

function createImages(array) {
  const items = array
    .map(({ largeImageURL, tags }) => `
      <li>
        <img src="${largeImageURL}" alt="${tags}">
      </li>
    `)
    .join("");

  listEl.insertAdjacentHTML("beforeend", items);
}

listBtn.addEventListener("click", loadMore);

function loadMore() {
  page += 1;

  getPicturesApi().then(res => {
    createImages(res.hits);

    if (res.hits.length < per_page) {
      listBtn.style.display = "none";
    }
  });
}




