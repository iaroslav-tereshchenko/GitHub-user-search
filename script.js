const searchForm = document.querySelector("[data-search-form]");
const searchInput = document.querySelector("[data-search-input]");
const userInfoContainer = document.querySelector("[data-user-info-container]");
const reposContainer = document.querySelector("[data-repos-container]");

const GITHUB_API_LINK = "https://api.github.com/users";

searchForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    
    const userName = searchInput.value.trim();
    searchInput.value = "";
    
    if (!userName) {
        alert("Please enter a username");
        return;
    }
    
    userInfoContainer.innerHTML = "<p>Loading...</p>";
    reposContainer.innerHTML = "";

    try {
        const userResponse = await fetch(`${GITHUB_API_LINK}/${userName}`);
        const user = await userResponse.json();

        if (!userResponse.ok) throw new Error("No users found...");

        userInfoContainer.innerHTML = `
            <div class="user-info"> 
            <img src=${user.avatar_url} alt="user avatar">
            <h2>${user.name || user.login}</h2>
            <p>${user.bio || "No bio available..."}</p>
            </div>
            `;

        const reposResponse = await fetch(user.repos_url);
        const repos = await reposResponse.json();
        console.log(repos)

        if (repos.length) {
            reposContainer.innerHTML = "<h2>Repositories:</h2>";
            repos.forEach(repo => {
                reposContainer.innerHTML += `
                <div class="repo">
                    <a href="${repo.html_url}" target="_blank">${repo.name}</a>
                </div>`
            })
        } else {
            reposContainer.innerHTML = "<p>No available repositories...</p>";
        }

    } catch (error) {
        userInfoContainer.innerHTML = `<p>${error.message}</p>`;
    }
})