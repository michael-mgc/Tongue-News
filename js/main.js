console.log ("funziona")

async function getNewStoryIds() {
    const response = await fetch("https://hacker-news.firebaseio.com/v0/newstories.json")
    const ids = await fetch(response);
    console.log(ids);
    
}

getNewStoryIds();