'use strict';

const form = document.querySelector('form');
const input = document.getElementById('query');
const results = document.getElementById('results');

form.addEventListener('submit', async function (evt) {
  evt.preventDefault(); // stop the form from opening the JSON page
  const value = input.value;

  try {
    const response = await fetch(`https://api.tvmaze.com/search/shows?q=${value}`);
    if (!response.ok) throw new Error('Invalid input!');
    const tvShows = await response.json();

    
    console.log(tvShows);

    
    results.innerHTML = ''; // c

    for (const tvShow of tvShows) {
      const article = document.createElement('article');

      const h2 = document.createElement('h2');
      h2.textContent = tvShow.show.name;

      const a = document.createElement('a');
      a.href = tvShow.show.url;
      a.target = '_blank';
      a.textContent = tvShow.show.url;

      const img = document.createElement('img');
      img.src = tvShow.show.image?.medium || 'https://placehold.co/210x295?text=No+image';
      img.alt = tvShow.show.name;

      const div = document.createElement('div');
      div.innerHTML = tvShow.show.summary;

      article.appendChild(h2);
      article.appendChild(a);
      article.appendChild(img);
      article.appendChild(div);
      results.appendChild(article);
    }
  } catch (error) {
    console.log(error.message);
  }
});