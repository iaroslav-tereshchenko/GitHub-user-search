# GitHub User Search App

A simple web application that allows users to search for GitHub profiles and explore their public repositories. A learning project.

🔗 Live demo: https://iaroslav-tereshchenko.github.io/GitHub-user-search/

## How it works

Enter a GitHub username and press the search button. The application fetches the user's profile information and public repositories using the GitHub REST API.

The profile section displays the user's avatar, name, and bio. Below it, a list of repositories is rendered with links to their respective GitHub pages.

If the user is not found or has no public repositories, an appropriate message is displayed.

## Tech stack

HTML, CSS, vanilla JavaScript, GitHub REST API

## What I practiced

- Selecting DOM elements with `data-` attributes
- Handling form submissions with `addEventListener`
- Making API requests using the `fetch()` API
- Working with asynchronous JavaScript (`async/await`)
- Handling HTTP responses and errors
- Dynamically rendering HTML using template literals and `innerHTML`
- Iterating over API response data with `forEach`
- Working with REST API endpoints and JSON data
- Updating the DOM based on API responses

## Possible improvements

- Pagination for repositories
- Repository descriptions and programming languages
- Additional profile statistics (followers, following, public repositories)
- Search input validation and improved error handling
- Responsive design improvements
- Repository sorting and filtering

![GitHub User Search App](screenshots/home_page.webp)
![GitHub User Search App](screenshots/search.webp)
