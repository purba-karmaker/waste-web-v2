# Waste Web

Waste Web helps neighbors find a second use for unwanted materials. Inspired by Too Good To Go, the original project was a collaboration with Kanishka Agarwal, who maintained the original repository. This portfolio edition reconstructs the project from a PDF and adds a redesigned interface, ZIP lookup, fallback guide, and browser-based feed and impact history. See the [original FemmeHacks project](https://github.com/purba-karmaker/waste-web).

![Waste Web home screen](preview.png)

## Run locally

Install JDK 17 or newer and Maven 3.9+. From the repository root run

```sh
mvn clean package
java -jar target/waste-web-1.0.jar
```

Open http://127.0.0.1:8080. Stop with Ctrl+C. Rebuild after edits.

## Docker and Render

Build with `docker build -t waste-web .` and run locally with `docker run --rm -p 127.0.0.1:8080:10000 waste-web`. For Render, choose a Docker web service from this repository, leave the root directory blank and set the health check path to `/api/health`. The container listens on PORT or 10000. Start with the built-in guide. Protect the analysis endpoint with access controls and rate limits before adding a provider key to a public deployment.

## Enable Groq

Create your own key at https://console.groq.com/keys. Stop the app, set GROQ_API_KEY in the terminal that will launch Java and start again. Never put keys in frontend files, screenshots, Git, or chat. A .env file is not loaded automatically.

Bash or zsh

    printf 'Groq key (hidden) '
    stty -echo
    read -r GROQ_API_KEY
    stty echo
    export GROQ_API_KEY
    java -jar target/waste-web-1.0.jar

PowerShell 7

    $env:GROQ_API_KEY = Read-Host 'Groq key' -MaskInput
    java -jar target/waste-web-1.0.jar

Try Denim offcuts, then Find reuse ideas. A successful provider response shows Groq AI. The home status only indicates key presence. If needed set GROQ_MODEL to an available Groq chat model supporting JSON object output. Default is openai/gpt-oss-20b. An unavailable model, invalid credential, timeout or rate limit activates the labeled guide.

## Demo walkthrough

1. Select Cardboard boxes. The example fills in 4 kg and ZIP 10001. Zippopotam.us resolves the city when reachable. The Maps link searches for real nearby options. Named partners are fictional exact ZIP and material matches.
2. Post to the demo feed, search for cardboard, then mark your post reused.
3. Open My impact. The new item adds 4 kg diverted and an illustrative 3.2 kg CO₂e estimate. Refresh to verify persistence. Remove the entry to undo it.

## Data and architecture

- Spring Boot serves static HTML, CSS and JavaScript. GET /api/health reports configuration. POST /api/analyze accepts JSON such as `{"description":"denim","category":"Textiles","kg":2}`. The Java HTTP client sends only those fields to Groq. Jackson checks the response structure. The browser selects local advice if no valid ideas return.
- Edit src/main/resources/static/data.js to replace sample listings, directory entries, guide text, search terms and estimated factors. Use five-digit ZIP strings and matching material names. Keep the first three sample entries aligned with the example buttons.
- localStorage holds posts and confirmations on one browser and origin. Clearing site data erases changes. No account, shared database, live reservations or notifications. The feed is a simulation. Confirm safe handling and local rules independently. Impact assumes each confirmed kilogram would otherwise go to landfill. Replace illustrative factors with sourced regional lifecycle data before making environmental claims.
- The server binds to loopback. Before public deployment add authentication, storage, moderation, rate limiting and spending controls. Never expose the key in a static deployment.
- Run ProviderCheck.main from a Java IDE with Maven test dependencies on the classpath for a local simulated Groq success and HTTP error checks. No key required.
- Fonts are DM Sans and Fraunces distributed via Fontsource. Licenses accompany the fonts.
