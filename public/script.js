const users = [
{ name:"Alice Johnson", role:"Frontend Developer", avatar:"https://i.pravatar.cc/150?img=1"},
{ name:"Michael Brown", role:"Backend Developer", avatar:"https://i.pravatar.cc/150?img=2"},
{ name:"Sarah Lee", role:"UI Designer", avatar:"https://i.pravatar.cc/150?img=3"},
{ name:"David Wilson", role:"DevOps Engineer", avatar:"https://i.pravatar.cc/150?img=4"},
{ name:"Emma Davis", role:"Product Manager", avatar:"https://i.pravatar.cc/150?img=5"},
{ name:"Daniel Taylor", role:"Mobile Developer", avatar:"https://i.pravatar.cc/150?img=6"},
{ name:"Sophia Martinez", role:"UI/UX Designer", avatar:"https://i.pravatar.cc/150?img=7"},
{ name:"James Anderson", role:"Data Analyst", avatar:"https://i.pravatar.cc/150?img=8"}
];

const promotions = {
"Frontend Developer": ["Senior Frontend Developer", "Lead Frontend Developer"],
"Backend Developer": ["Senior Backend Developer", "Lead Backend Developer"],
"UI Designer": ["Senior UI Designer", "Design Lead"],
"DevOps Engineer": ["Senior DevOps Engineer", "DevOps Lead"],
"Product Manager": ["Senior Product Manager", "Head of Product"],
"Mobile Developer": ["Senior Mobile Developer", "Mobile Lead"],
"UI/UX Designer": ["Senior UI/UX Designer", "Design Lead"],
"Data Analyst": ["Senior Data Analyst", "Analytics Lead"]
};

const container = document.getElementById("userContainer");

function createCard(user){

    const card = document.createElement("div");

    card.className = "bg-indigo-100 p-6 rounded-xl shadow-lg hover:scale-105 transition-all duration-300 text-center";

    card.setAttribute("data-name", user.name.toLowerCase());

    card.innerHTML = `
        <img src="${user.avatar}" class="w-20 h-20 rounded-full mx-auto mb-4">
        <h2 class="text-lg font-semibold">${user.name}</h2>
        <p class="role text-gray-600 mb-4">${user.role}</p>

        <div class="flex justify-center gap-3">

        <button class="promote bg-indigo-500 text-white px-3 py-1 hover:bg-indigo-600 rounded">
            Promote
        </button>

        <button class="remove border border-indigo-500 text-indigo-600 hover:bg-indigo-50 px-3 py-1 rounded">
            Remove
        </button>

    </div>
    `;

container.appendChild(card);

}

users.forEach(user => createCard(user));


container.addEventListener("click", function(e){

    const card = e.target.closest(".shadow-lg");
    if(e.target.classList.contains("promote")){

        const roleElement = card.querySelector(".role");
        let currentRole = roleElement.textContent;

        for (const baseRole in promotions){
            if(currentRole === baseRole){
                roleElement.textContent = promotions[baseRole][0];
                return;
            }

            if(currentRole === promotions[baseRole][0]){
                roleElement.textContent = promotions[baseRole][1];
            return;
            }

            if(currentRole === promotions[baseRole][1]){
                alert("User already at highest role");
            return;
            }

        }

    }


    if (e.target.classList.contains("remove")){

        card.classList.add("opacity-0", "scale-90");

        setTimeout(() => {
            card.remove();
        }, 300);

    }

});

const searchInput = document.getElementById("searchInput");
searchInput.addEventListener("input", function(){

    const value = this.value.toLowerCase();
    const cards = document.querySelectorAll("#userContainer > div");

    cards.forEach(card => {
        const name = card.getAttribute("data-name");

        if(name.includes(value)){
            card.style.display = "block";
        }
        else{
            card.style.display = "none";
        }
    });
});