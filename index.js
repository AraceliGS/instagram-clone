const posts = [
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

const main = document.getElementById("main-body");
let postContent = "";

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
                    <img src="${posts[i].post}" class="post-img" alt="Post image which is showing a painting of ${posts[i].name}">
                </section>
                <section class="reactions-section">
                    <div>
                        <img src="images/icon-heart.png" class="reaction-icon" alt="Like button">
                        <img src="images/icon-comment.png" class="reaction-icon" alt="Comment button">
                        <img src="images/icon-dm.png" class="reaction-icon" alt="DM button">
                    </div>
                    <p class="counter"><span>${posts[i].likes}</span> likes</p>
                    <article class="comment-section">
                        <h3 class="username">${posts[i].username}</h3>
                        <p>${posts[i].comment}</p>
                    </article>
                </section>
            </article>`
    }

    main.innerHTML = postContent 

}

loadPosts();
const images = document.getElementsByClassName("post-img");
console.log(images);

/* images.addEventListener("dblclick", function(event) {
    console.log(images);
}); */

function findPost () {
    let allPosts = document.getElementsByClassName("counter");
    console.log(allPosts);
}


findPost();

