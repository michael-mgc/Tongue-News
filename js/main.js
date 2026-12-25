console.log ("funziona")

async function getNewStoryIds() {
    const response = await fetch("https://hacker-news.firebaseio.com/v0/newstories.json")
    const ids = await response.json();
    console.log(ids);
    
}

getNewStoryIds();