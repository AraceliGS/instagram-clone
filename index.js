/* Changed from const variable to let*/
let posts = [
    {
        name: "Vincent van Gogh",
        username: "vincey1853",
        location: "Zundert, Netherlands",
        avatar: "images/avatar-vangogh.jpg",
        post: "images/post-vangogh.jpg",
        comment: "just took a few mushrooms lol",
        likes: 21
    },
    {
        name: "Gustave Courbet",
        username: "gus1819",
        location: "Ornans, France",
        avatar: "images/avatar-courbet.jpg",
        post: "images/post-courbet.jpg",
        comment: "i'm feelin a bit stressed tbh",
        likes: 4
    },
        {
        name: "Joseph Ducreux",
        username: "jd1735",
        location: "Paris, France",
        avatar: "images/avatar-ducreux.jpg",
        post: "images/post-ducreux.jpg",
        comment: "gm friends! which coin are YOU stacking up today?? post below and WAGMI!",
        likes: 152
    }
]

const main = document.getElementById("main-body")
const postsFromLocalStorage = JSON.parse(localStorage.getItem("posts"))
let postContent = ""

if(postsFromLocalStorage)
    posts = postsFromLocalStorage

/* Load Posts in page*/
function loadPosts() {
    for(let i = 0; i < posts.length; i++) {
    postContent += `<article>
                <section class="user-info-section">
                    <img src="${posts[i].avatar}" class="user-profile-img" alt="Profile picture of the user ${posts[i].username} who made the post">
                    <div class="user-info-container">
                        <h1>${posts[i].name}</h1>
                        <h2>${posts[i].location}</h2>
                    </div>
                </section>
                <section class="image-section">
                    <img src="${posts[i].post}" id="img-post-${posts[i].username}" class="post-img" alt="Post image which is showing a painting of ${posts[i].name}">
                </section>
                <section class="reactions-section">
                    <div>
                        <img src="images/icon-heart.png" id="like-btn-${posts[i].username}" class="reaction-icon like-btn" alt="Like button">
                        <img src="images/icon-comment.png" class="reaction-icon" alt="Comment button">
                        <img src="images/icon-dm.png" class="reaction-icon" alt="DM button">
                    </div>
                    <p class="counter"><span id="counter-${posts[i].username}">${posts[i].likes}</span> likes</p>
                    <article class="comment-section">
                        <h3 class="username">${posts[i].username}</h3>
                        <p>${posts[i].comment}</p>
                    </article>
                </section>
            </article>`
    }

    main.innerHTML = postContent 

}

loadPosts()

/*Update Info on LocalStorage*/
function updatePostInfo(username, likes) {
    console.log(username,likes);
    for(let i = 0; i < posts.length; i++) {
        if(username === posts[i].username)
            posts[i].likes = likes
    }

    localStorage.setItem("posts", JSON.stringify(posts));
}

/* Update number of likes for post - double click event*/
const images = document.querySelectorAll(".post-img")
const allPosts = document.querySelectorAll(".like-btn")

function updateNumOfLikes(arr) {
    for (let i = 0; i < arr.length; i++) {
        arr[i].addEventListener("dblclick", function(event) {
            let likeBtnId = event.target.id
            let usernamePost = likeBtnId.slice(9)
            let counterId = "counter-" + usernamePost
            const usernameCounter = document.getElementById(counterId)
            let postCount = Number(usernameCounter.textContent)
            postCount+=1
            usernameCounter.textContent = postCount
            updatePostInfo(usernamePost, postCount);
        }); 
    }   
    
}

updateNumOfLikes(allPosts);
updateNumOfLikes(images);

