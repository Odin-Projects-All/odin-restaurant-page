export function aboutPage() {
    const container = document.querySelector("#content");
    container.innerHTML = "";

    // Main About Section
    const aboutSection = document.createElement("section");
    aboutSection.classList.add("about-section");

    const heading = document.createElement("h1");
    heading.textContent = "About Gideon's Kitchen";
    aboutSection.appendChild(heading);

    // Chef Bio Sub-section
    const bioHeading = document.createElement("h2");
    bioHeading.textContent = "The Visionary Behind the Disaster";
    aboutSection.appendChild(bioHeading);

    const bioText1 = document.createElement("p");
    bioText1.textContent = "Chef Gideon started this restaurant with one simple goal: to ruin dining forever by setting the bar so impossibly high that every other meal you ever eat tastes like cardboard.";
    aboutSection.appendChild(bioText1);

    const bioText2 = document.createElement("p");
    bioText2.textContent = "Known for his trademark deadpan stare and deeply confusing critiques, Chef Gideon treats every dish like a crime scene of pure, unadulterated culinary genius. If he tells you to pack your knives and get out, congratulations! You just earned a Michelin star in his heart.";
    aboutSection.appendChild(bioText2);

    // Reviews Sub-section
    const reviewsHeading = document.createElement("h2");
    reviewsHeading.textContent = "What People Are Saying";
    aboutSection.appendChild(reviewsHeading);

    const reviews = [
        {
            quote: "\"I threw my fork across the room in disgust. Disgust at myself for wasting 30 years eating food that wasn't this quiche.\"",
            author: "— Totally Real Food Critic"
        },
        {
            quote: "\"Chef Gideon looked me dead in the eyes and said my dinner was an insult to human taste buds... because it was clearly meant for angels.\"",
            author: "— Confused Regular"
        },
        {
            quote: "\"Worst night of my life. Nowhere else will ever compare. Five stars.\"",
            author: "— Local Diner"
        }
    ];

    reviews.forEach((review) => {
        const reviewCard = document.createElement("div");
        reviewCard.classList.add("review-card");

        const quote = document.createElement("p");
        quote.textContent = review.quote;

        const author = document.createElement("p");
        author.textContent = review.author;

        reviewCard.appendChild(quote);
        reviewCard.appendChild(author);
        aboutSection.appendChild(reviewCard);
    });

    // Contact / Hours Sub-section
    const infoHeading = document.createElement("h2");
    infoHeading.textContent = "Visit Us (If You Dare)";
    aboutSection.appendChild(infoHeading);

    const hours = document.createElement("p");
    hours.textContent = "Hours: Tuesday – Sunday, 5:00 PM – 11:00 PM (Closed Mondays for intense staring)";
    aboutSection.appendChild(hours);

    const address = document.createElement("p");
    address.textContent = "Location: 123 Culinary Whiplash Blvd, Flavor Town";
    aboutSection.appendChild(address);

    container.appendChild(aboutSection);
}