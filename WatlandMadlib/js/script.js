const form = document.getElementById("madLibsForm");
const storyOutput = document.getElementById("storyOutput");

function generateStory() {

    const name = document.getElementById("name").value.trim();
    const occupation = document.getElementById("occupation").value.trim();
    const animal = document.getElementById("animal").value.trim();
    const accessory = document.getElementById("accessory").value.trim();
    const clothing = document.getElementById("clothing").value.trim();
    const object = document.getElementById("object").value.trim();
    const liquid = document.getElementById("liquid").value.trim();
    const food2 = document.getElementById("food2").value.trim();
    const drink = document.getElementById("drink").value.trim();
    const music = document.getElementById("music").value.trim();
    const mats = document.getElementById("mats").value.trim();
    const exclamation = document.getElementById("exclamation").value.trim();
    const plural = document.getElementById("plural").value.trim();
    const adjective = document.getElementById("adjective").value.trim();
    const adjective2 = document.getElementById("adjective2").value.trim();
    const smelly = document.getElementById("Smelly").value.trim();
    const food = document.getElementById("food").value.trim();
    const ending = form.querySelector('input[name="ending"]:checked')?.value || "found";

    let story = `
        <h3>The Forgetful wizard</h3>
        <p>
            Once upon a time in a rather ${adjective} kingdom far away there lived a wizard called ${name}.
             He was the most powerful wizard in the land, which is a bit of an achievement,
              but he did have one major flaw in that he couldn't remember any of his spells. 
              One morning he woke up, put on his ${clothing} and found to his utter horror that his magical wand had been replaced by a ${object}. 
              "Oh ${exclamation}" he cried. At that very moment a very small ${animal} in a hat flew through his window with a letter in its mouth. 
              The letter read: "The evil ${occupation} has stolen all the kingdom's ${plural}! 
              You must save us before it's too late!" 
        </p>
        <p>
             The wizard immediately leapt onto his ${animal} and was off towards the ${adjective2} mountains.
              After hours of travel, he came upon a dark cave which reeked of ${smelly}. 
              Inside the cave the evil ${occupation} was seated upon a throne of ${mats}, eating a massive bowl of ${food2}.
               "You'll never defeat me!" bellowed the villain.
              "My powers are all derived from ${liquid}!" 
        </p>
        <p>
             The wizard raised his wand and cast his most powerful spell. 
             All he achieved was to turn the villain into a colossal ${animal} wearing a ${accessory}! 
             The wizard was absolutely shocked and immediately snatched up the stolen ${plural} before bolting.
             On his return to the kingdom, he was met with a huge celebration and everyone was in raptures. 
             There were loads of ${food}, ${drink} and ${music}. The king rewarded him with a magnificent golden statue of himself on a ${animal}.
             From that point on, he was the greatest hero in the kingdom.
        </p>
    `;

    if (ending === "found") {
        story += `<p>and ${name} finally remembered his spell!</p>`;
    } else {
        story += `<p>and ${name} never remembered his spell.</p>`;
    }

    storyOutput.innerHTML = story;
    storyOutput.scrollIntoView({ behavior: "smooth", block: "start" });
}

form.addEventListener("submit", function (event) {
    event.preventDefault();
    generateStory();
});

document.getElementById("submitStory").addEventListener("click", function (event) {
    event.preventDefault();
    generateStory();
});