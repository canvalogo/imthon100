import { movies } from "./movies.js";

let wrapper = document.querySelector('#wrapper');
const input = document.querySelector('#input');
const btnAz = document.getElementById('btnAz')
const btnZa = document.getElementById('btnZa')
const searchBtn = document.querySelector('#search-btn');


function renderMovies(filteredMovies) {
  wrapper.innerHTML = '';
  if (filteredMovies.length === 0) {
    wrapper.innerHTML = '<p class="text-center">No movies found</p>';
    return;
  }
  console.log("FILTER", filteredMovies)
  filteredMovies.forEach(item => {
    let div = document.createElement('div');
    div.innerHTML = `
      <div class="card bg-base-100 w-96 shadow-sm">
        <figure>
          <img src="dead.png" alt="Movie Image" />
        </figure>
        <div class="card-body">
          <h2 class="card-title">${item.Title}</h2>
          <p>${item.language}</p>
          <p>${item.movie_year}</p>
          <p>${item.Categories}</p>
          <p>${item.summary}</p>
          <div class="flex centr">
            <p>${item.imdb_id}</p>
            <p>${item.runtime}</p>
            <p>${item.language}</p>
          </div>
          <p>${item.ytid}</p>
          <div class="card-actions justify-end">
            <button class="btn btn-primary">Buy Now</button>
          </div>
        </div>
      </div>
    `;
    wrapper.append(div);
  });
}


renderMovies(movies);


searchBtn.addEventListener('click', () => {
  const searchText = input.value.trim().toLowerCase();

  if (searchText === '') {
    renderMovies(movies);
    return;
  }

  const filtered = movies.filter(movie =>
    movie.Title && typeof movie.Title === 'string' && movie.Title.toLowerCase().includes(searchText)
  );

  if (filtered.length === 0) {
    wrapper.innerHTML = '<p class="text-center">No movies found</p>';
  } else {
    renderMovies(filtered);
  }
});

let categoryBox = document.getElementById('categoryBox')
function renderCategory() {
  movies.forEach(pok => {


    let li = document.createElement('li')
    li.innerHTML = `
<a href="">${pok.candy}</a>
  
  `
    categoryBox.append(li)
  })
}
renderCategory()
btnAz.addEventListener('click', () => { })