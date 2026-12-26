
async function getNewStoryIds() {
    const response = await fetch("https://hacker-news.firebaseio.com/v0/newstories.json");
    const ids = await response.json();
    return ids;
}

function getPage (ids, start, count){
    const firstTen = ids.slice( start, count);
    return firstTen;
}

async function init(){
    const ids = await getNewStoryIds();
    const firstTen = getPage(ids, 0, 10);
    console.log(firstTen);
}
 


init()

