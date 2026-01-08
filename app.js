const moodInput = document.getElementById("mood-input");
const generateButton = document.getElementById("generate-button");
const statusText = document.getElementById("status");
const currentImage = document.getElementById("current-image");
const imagePlaceholder = document.getElementById("image-placeholder");
const currentCaption = document.getElementById("current-caption");
const historyGrid = document.getElementById("history");
const moodButtons = document.querySelectorAll(".mood-button");

const history = [];

const setStatus = (message) => {
  statusText.textContent = message;
};

const updateCurrentImage = (imageUrl, description) => {
  currentImage.src = imageUrl;
  currentImage.alt = description;
  currentImage.classList.add("is-visible");
  imagePlaceholder.style.display = "none";
  currentCaption.textContent = description;
};

const addHistoryCard = (imageUrl, description) => {
  history.unshift({ imageUrl, description });

  const card = document.createElement("div");
  card.className = "history-card";

  const image = document.createElement("img");
  image.src = imageUrl;
  image.alt = description;

  const label = document.createElement("p");
  label.textContent = description;

  card.appendChild(image);
  card.appendChild(label);

  historyGrid.prepend(card);
};

const requestImage = async (description) => {
  setStatus("Generating your personalized image...");
  generateButton.disabled = true;
  moodButtons.forEach((button) => {
    button.disabled = true;
  });

  try {
    const response = await fetch("/api/generate-image", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ prompt: description }),
    });

    if (!response.ok) {
      throw new Error("Unable to generate image.");
    }

    const data = await response.json();

    updateCurrentImage(data.imageUrl, description);
    addHistoryCard(data.imageUrl, description);
    setStatus("Image ready. Reflect on your mood!");
  } catch (error) {
    setStatus("Something went wrong. Please try again in a moment.");
  } finally {
    generateButton.disabled = false;
    moodButtons.forEach((button) => {
      button.disabled = false;
    });
  }
};

const handleGenerate = () => {
  const description = moodInput.value.trim();
  if (!description) {
    setStatus("Please enter how you are feeling before generating an image.");
    return;
  }

  requestImage(description);
  moodInput.value = "";
};

moodButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const mood = button.dataset.mood;
    requestImage(`A serene illustration that represents feeling ${mood.toLowerCase()}.`);
  });
});

generateButton.addEventListener("click", handleGenerate);

moodInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    handleGenerate();
  }
});
