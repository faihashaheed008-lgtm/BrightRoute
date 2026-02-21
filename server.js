/* =========================
   BRIGHT ROUTE JAVASCRIPT
========================= */

/* ===== ROADMAP GENERATOR ===== */

function generateRoadmap() {

    const interest = document.getElementById("interest").value;
    const output = document.getElementById("roadmapOutput");

    let intro = "";
    let steps = [];

    if (interest === "AI") {
        intro = "Artificial Intelligence is transforming industries worldwide. This path builds programming, machine learning, and deployment skills.";
        steps = [
            { title: "Master Python", desc: "Learn core programming and data structures." },
            { title: "Study Machine Learning", desc: "Understand models and real datasets." },
            { title: "Build AI Project", desc: "Create chatbot or prediction system." },
            { title: "Deploy & Compete", desc: "Launch project and join hackathons." }
        ];
    }

    if (interest === "Robotics") {
        intro = "Robotics combines electronics and programming to build intelligent machines.";
        steps = [
            { title: "Electronics Basics", desc: "Understand circuits and sensors." },
            { title: "Work with Arduino", desc: "Program hardware systems." },
            { title: "Build a Robot", desc: "Create working prototype." },
            { title: "Showcase Project", desc: "Present your innovation." }
        ];
    }

    if (interest === "UI/UX") {
        intro = "UI/UX design creates beautiful and intuitive digital experiences.";
        steps = [
            { title: "Learn Design Basics", desc: "Typography and layout systems." },
            { title: "Master Figma", desc: "Create interactive prototypes." },
            { title: "Redesign App", desc: "Improve usability." },
            { title: "Build Portfolio", desc: "Showcase your designs." }
        ];
    }

    if (interest === "Space Tech") {
        intro = "Space Technology focuses on aerospace innovation and physics fundamentals.";
        steps = [
            { title: "Strengthen Physics", desc: "Master mechanics and math." },
            { title: "Study Rockets", desc: "Learn propulsion basics." },
            { title: "Build Simulations", desc: "Create aerospace models." },
            { title: "Join Research Clubs", desc: "Engage in space communities." }
        ];
    }

    if (interest === "Gaming") {
        intro = "Game development merges storytelling, creativity and programming.";
        steps = [
            { title: "Learn Game Logic", desc: "Understand coding fundamentals." },
            { title: "Use Game Engines", desc: "Build 2D or 3D games." },
            { title: "Create Demo", desc: "Develop playable project." },
            { title: "Publish & Improve", desc: "Refine with feedback." }
        ];
    }

    // Clear previous output
    output.innerHTML = "";

    // Add intro
    output.innerHTML += `<div class="route-intro">${intro}</div>`;

    // Add steps with animation delay
    steps.forEach((step, index) => {
        output.innerHTML += `
        <div class="step" style="animation-delay:${index * 0.2}s">
            <h4>${step.title}</h4>
            <p>${step.desc}</p>
        </div>
        `;
    });
}


/* ===== PROGRESS TRACKER ===== */

let progress = localStorage.getItem("progress") || 0;
progress = parseInt(progress);

window.onload = function () {
    updateProgress();
};

function markComplete() {
    if (progress < 100) {
        progress += 10;
        localStorage.setItem("progress", progress);
        updateProgress();

        // Optional: celebration when complete
        if (progress === 100) {
            setTimeout(() => {
                alert("🎉 Congratulations! You completed your learning path!");
            }, 300);
        }
    }
}

function resetProgress() {
    progress = 0;
    localStorage.setItem("progress", progress);
    updateProgress();
}

function updateProgress() {
    const bar = document.getElementById("progressBar");
    const text = document.getElementById("progressText");

    if (bar && text) {
        bar.style.width = progress + "%";
        text.innerText = progress + "% Completed";
    }
}