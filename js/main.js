
async function getNewStoryIds() {
    const response = await fetch("https://hacker-news.firebaseio.com/v0/newstories.json");
    const ids = await response.json();
    return ids;
}

function getPage (ids, start, count){
    const firstTen = ids.slice( start, count);
    return firstTen;
}

async function getStoryDetail(id) {
    const response = await fetch(`https://hacker-news.firebaseio.com/v0/item/${id}.json`);
    const story = await response.json();
    return story;
    
}

async function init(){
    const ids = await getNewStoryIds();
    const firstTen = getPage(ids, 0, 10);
    console.log(firstTen);
    const story = await getStoryDetail(firstTen[0]);
    console.log (story);
}
 


init()

