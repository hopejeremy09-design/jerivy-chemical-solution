
// 1. Variables
const companyName = "Jerivy Chemical Solution";

// 2. Function
function welcomeVisitor() {
    console.log("Welcome to " + companyName);
}

// 3. Event
document.addEventListener("DOMContentLoaded", function () {

    // 4. Run the function
    welcomeVisitor();

    // 5. Make website navigation smooth
    document.querySelectorAll('a[href^="#"]').forEach(link => {
        const targetId = link.getAttribute("href");

        if (targetId && targetId.length > 1) {
            link.addEventListener("click", function(event) {
                const target = document.querySelector(targetId);

                if (target) {
                    event.preventDefault();
                    target.scrollIntoView({
                        behavior: "smooth"
                    });
                }
            });
        }
    });

});
