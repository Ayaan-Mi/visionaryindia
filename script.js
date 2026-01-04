const overlay = document.getElementById("overlay");
const post = document.querySelector(".post");

function openPost() {
  overlay.classList.add("active");
  document.body.style.overflow = "hidden";
}

function closePost() {
  overlay.classList.remove("active");
  document.body.style.overflow = "auto";
}

/* Click outside post closes it */
overlay.addEventListener("click", closePost);

/* Prevent closing when clicking inside */
post.addEventListener("click", (e) => {
  e.stopPropagation();
});

const likeBtn = document.getElementById("likeBtn");
const likeCount = document.getElementById("likeCount");

let likes = 6;
let liked = false;

likeBtn.addEventListener("click", () => {
  liked = !liked;

  if (liked) {
    likes++;
    likeBtn.classList.add("liked");
  } else {
    likes--;
    likeBtn.classList.remove("liked");
  }

  likeCount.textContent = likes;
});
