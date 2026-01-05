function generateRecipe(response) {
  let userInput = document.querySelector("#instruction-input").value;
  
  let responseText = document.querySelector(".response");
  responseText.classList.add("show");

  if (userInput <= 0) {
    responseText.classList.remove("show");
  }

  new Typewriter("#typewriter", {
    strings: response.data.answer,
    autoStart: true,
    delay: 40,
    cursor: null,
  });
}



function handleClick(event) {
  event.preventDefault();
  let userInput = document.querySelector("#instruction-input").value;

  let responseText = document.querySelector("#typewriter");
  responseText.classList.add("show");

  if (userInput <= 0) {
    responseText.classList.remove("show");
    alert("Please enter a dish name.");
  } else {
    responseText.innerHTML = "🧑‍🍳Generating recipe...";
  }

  let apiKey = "568925f93ofcc31043b0b8154ebt149a";
  let context =
    "You are the a culinary engine. Your goal is to transform a single-word or short-phrase input into a high-speed, minimalist recipe that can be prepared in under 20 minutes. provide clear, concise instructions and a brief list of ingredients. Focus on simplicity and speed, ensuring that the recipe is easy to follow and quick to prepare.  Do not add any additional commentary or information beyond the recipe itself.Use the following format: <strong>Ingredients:</strong><br>list of ingredients<br><strong>Instructions:</strong><br>step-by-step instructions.<br>End with a fun cooking tip related to the recipe.";
  let prompt = ` Generate a quick recipe for ${userInput}. `;
  let apiUrl = `https://api.shecodes.io/ai/v1/generate?prompt=${prompt}&context=${context}&key=${apiKey}`;

  axios.get(apiUrl).then(generateRecipe);
}
let button = document.querySelector("#generate-btn");
button.addEventListener("click", handleClick);
