function getCurrentRoute() {

    const hash = window.location.hash.replace("#", "");

    if (!hash) {
        return "home";
    }

    return hash;
}


function navigateTo(route) {

    window.location.hash = route;
}


window.addEventListener("hashchange", () => {

    if (typeof renderRoute === "function") {
        renderRoute();
    }

});


document.addEventListener("click", (event) => {

    const routeLink = event.target.closest("[data-route]");

    if (!routeLink) {
        return;
    }

    event.preventDefault();

    const route = routeLink.dataset.route;

    navigateTo(route);

});