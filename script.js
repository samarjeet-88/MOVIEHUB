const form=document.querySelector('.form');
const inputBox=document.querySelector('#search-input-box');
const list=document.querySelector('.search-list');
let resultDiv=document.querySelector('.display-movie');

let latestSearch="";


const API_KEY='fc1fef96';

function validateMovieTitle(movieTitle){
    if(movieTitle==='' || typeof(movieTitle)==='number'){
        return false;
    }return true;
}

function displayDropDownMovies(movie){
    const movieTitle=movie.Title;
    const movieImage=movie.Poster;
    const movieYear=movie.Year;


    const listItem=document.createElement('div');
    listItem.classList.add('search-list-item');

    const listItemImgContainer=document.createElement('div');
    listItemImgContainer.classList.add('search-item-thumbnail');
    const listItemTextContainer=document.createElement('div');
    
    const img=document.createElement('img');
    // img.setAttribute('src',movieImage);
    img.src=movieImage;
    img.onerror=function(){
        this.src="image_not_found.png"
    }
    listItemImgContainer.appendChild(img);

    const h3=document.createElement('h3');
    const textNode=document.createTextNode(movieTitle);
    h3.appendChild(textNode);

    const p=document.createElement('p');
    const paraNode=document.createTextNode(movieYear);
    p.appendChild(paraNode);


    listItemTextContainer.appendChild(h3);
    listItemTextContainer.appendChild(p);

    listItem.appendChild(listItemImgContainer);
    listItem.appendChild(listItemTextContainer);

    listItem.addEventListener('click',()=>{
        fetchFullMovieDetails(movie.Title);
        inputBox.value=movie.Title
    })
    

    list.appendChild(listItem);

}



async function fetchFromApiForList(searchTerm){
    latestSearch=searchTerm
    if(searchTerm.length>2){
        try{
            const res=await fetch(`https://www.omdbapi.com/?s=${searchTerm}&page=1&apikey=${API_KEY}`);
            const data= await res.json();
            if(searchTerm!==latestSearch) return;
            const movies=data.Search;
            list.style.display='block';
            if(movies){
                movies.forEach((movie)=>displayDropDownMovies(movie))
            }
        }catch(e){
            console.log("error", e)
        } 
    }else{
        list.style.display='none';
        list.innerHTML = '';
    }
}



inputBox.addEventListener("input",function(e){
    const searchTerm = inputBox.value.trim();
    list.innerHTML='';
    fetchFromApiForList(searchTerm)
})


async function fetchFullMovieDetails(movieName){
    try{
        const URL = `https://www.omdbapi.com/?t=${movieName}&apikey=${API_KEY}&plot=full`;
        const res=await fetch(URL);
        const movie=await res.json();
        list.innerHTML='';
        list.style.display='none';
        displayFullDetail(movie);
    }catch(e){
        //print on the screen=>wrong movie name
    }
}

function displayFullDetail(movieData){
    // console.log(movieData)
    if (!movieData || movieData.Response === "False") {
        resultDiv.innerHTML = `
            <div class="no-result">
                <h3>NO RESULT FOUND</h3>
            </div>
        `;
        resultDiv.style.display = 'flex';
        return;
    }
    const movieTitle=movieData.Title;
    const year=movieData.Year;
    const ratings=movieData.Rated;
    const releaseDate=movieData.Released;
    const genre=movieData.Genre;
    const director=movieData.Director;
    const actor=movieData.Actors;
    const plot=movieData.Plot;
    const language=movieData.Language;
    const award=movieData.Awards;
    const poster=movieData.Poster==="N/A"?"image_not_found.png":movieData.Poster;

    resultDiv.innerHTML = `
    <div class="movie-picture">
        <img src="${poster}" alt="">
    </div>
    <div class="movie-text">
        <h1>${movieTitle}</h1>
        <div class="movie-details">
            <p class="year">Year: ${year}</p>
            <p class="ratings">Ratings: ${ratings}</p>
            <p class="released">Released: ${releaseDate}</p>
        </div>
        <p class="genre"><b>Genre: </b> ${genre}</p>
        <p class="writer"><b>Director: </b>${director}</p>
        <p class="actors"><b>Actors: </b>${actor}</p>
        <p class="plot"><b>Plot: </b>${plot}</p>
        <p class="language"><b>Language: </b>${language}</p>
        <p class="awards"><b><i class="fa-solid fa-award"></i></b>${award}</p>
    </div>`;
    resultDiv.style.display='flex';
}

form.addEventListener('submit',function(e){
    e.preventDefault();

    const movieName=inputBox.value.trim();
    fetchFullMovieDetails(movieName);
})