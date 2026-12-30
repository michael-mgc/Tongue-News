// Registra: chiama le altre funzioni nell'ordine giusto
async function init(){
    const ids = await getNewStoryIds();
    const firstTen = getPage(ids, 0, 10);
    console.log(firstTen);
    const stories = await getStories(firstTen);
    console.log (stories);
    console.log (stories.map(story => story.title));
    renderStories(stories);

}
// Rete: chiede all'API la lista degli ID delle ultime notizie
async function getNewStoryIds() {
    const response = await fetch("https://hacker-news.firebaseio.com/v0/newstories.json");
    const ids = await response.json();
    return ids;
}

// lista; ne taglia un pezzo
function getPage (ids, start, count){
    const firstTen = ids.slice( start, count);
    return firstTen;
}

// Rete: chiede il dettaglio di TUTTI gli ID, lanciando le chiamate insieme
async function getStories(ids) {
    const promises = ids.map(id => getStoryDetail(id))
    const stories = await Promise.all(promises);
    return stories;
    
}

// Rete: chiede il dettaglio di UN solo ID
async function getStoryDetail(id) {
    const response = await fetch(`https://hacker-news.firebaseio.com/v0/item/${id}.json`);
    const story = await response.json();
    return story;
    
}

// Data: trasforma i secondi di Hacker News in una data leggibile
function formatDate(timestamp) {  
    const date = new Date(timestamp * 1000);
    return date.toLocaleDateString("it-IT");
}



 

// Pagina: mostra le notizie nel contenitore
function renderStories(stories) {
    const list = document.querySelector("#news-list");

    stories.forEach(story => {
        const title = document.createElement("h2");
        const link = document.createElement("a");

        title.textContent = story.title;
        link.textContent = story.title;
        link.href = story.url || `https://news.ycombinator.com/item?${story.id}`;
        link.target = `_blank`;
        link.rel = "noopener noreferrer";

        list.appendChild(title);
        title.appendChild(link);

        const date = document.createElement("p");
        date.textContent = formatDate(story.time);
        list.append(date);
    });
}


init()
