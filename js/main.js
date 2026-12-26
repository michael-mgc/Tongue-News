console.log ("funziona")

async function getNewStoryIds() {
    const response = await fetch("https://hacker-news.firebaseio.com/v0/newstories.json");
    const ids = await response.json();
    console.log(ids);
    const firstTen = ids.slice( 0, 10);
    console.log(firstTen);

}

getNewStoryIds();