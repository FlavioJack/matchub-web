const playerNameInput = document.querySelector('.player-input');
const addPlayerBtn = document.querySelector('.add-player-btn');
const delPlayerBtn = document.querySelector('.del-player-btn');
const delAllPlayersBtn = document.querySelector('.del-allplayers-btn');
const playersList = document.querySelector('.players-list');

const teamNameInput = document.querySelector('.team-input');
const addTeamBtn = document.querySelector('.add-team-btn');
const delTeamBtn = document.querySelector('.del-team-btn');
const delAllTeamsBtn = document.querySelector('.del-allteams-btn');
const teamsList = document.querySelector('.teams-list');

const matchNameInput = document.querySelector('.match-input');
const dateInput = document.querySelector(".match-date");
const addMatchBtn = document.querySelector('.add-match-btn');
const delMatchBtn = document.querySelector('.del-match-btn');
const delAllMatchesBtn = document.querySelector('.del-allmatches-btn');
const matchesList = document.querySelector('.matches-list');

const firstId = 1;

// ---------------------------------
// ------ MAIN DATA STRUCTURE ------
// ---------------------------------
 
const S = {
    players: [],
    teams: [],
    matches: [],
    nextPlayerId: firstId,
    nextTeamId: firstId,
    nextMatchId: firstId
}





// ---------------------------------
// ----------- FUNCTIONS -----------
// ---------------------------------

/* ******************** */
/* ***** Graphics ***** */
/* ******************** */

function renderPlayers(){
    playersList.textContent = "";
    S.players.forEach(p => {
        const newItem = document.createElement('LI');
        newItem.setAttribute("data-id", p.id);
        newItem.innerHTML = `
            ${p.name}
            <input type="checkbox" class="checkbox">
        `;
        //newItem.textContent = p.name;
        playersList.appendChild(newItem);
    });
}

function renderTeams(){
    teamsList.textContent = "";
    S.teams.forEach(t => {
        const newItem = document.createElement('LI');
        newItem.setAttribute("data-id", t.id);
        newItem.innerHTML = `
            ${t.name}
            <input type="checkbox" class="checkbox">
        `;
        teamsList.appendChild(newItem);
    });
}

function renderMatches(){
    matchesList.textContent = "";
    S.matches.forEach(m =>{
        const newItem = document.createElement('LI');
        newItem.setAttribute();
        newItem.innerHTML = `
            ${m.name}
            <input type="checkbox" class="checkbox">
        `;
        matchesList.appendChild(newItem);
    });
}

function render(){
    renderPlayers();
    renderTeams();
    renderMatches();
    console.log(S);
}



/* ***************** */
/* ***** Logic ***** */
/* ***************** */

/*======== PLAYERS ========*/

function createPlayer(pname){
    S.players.push({
        id: S.nextPlayerId++, 
        name: pname
    });
}

function deletePlayers(pidList){
    // da capire come funziona .filter
    // S.players = S.players.filter(p => !pidList.includes(p.id));
    pidList.forEach(pid=>{
        const i = S.players.findIndex(p => p.id === pid);
        if(i !== -1){
            S.players.splice(i, 1);
        }
    });
}

function deleteAllPlayers(){
    S.players.length = 0; // svuota array
    S.nextPlayerId = firstId; // reset del nextId
}

/*======== TEAMS ========*/

function createTeam(tname){
    S.teams.push({
        id: S.nextTeamId++,
        name: tname,
        players: [],
    });
}

function deleteTeams(tidList){
    // da capire come funziona .filter
    // S.players = S.players.filter(p => !pidList.includes(p.id));
    tidList.forEach(tid=>{
        const indexes = S.teams.findIndex(t => t.id === tid);
        if(indexes !== -1){
            S.teams.splice(indexes, 1); // delete team item
        }
    });
}

function deleteAllTeams(){
    S.teams.length = 0; // empty array
    S.nextTeamId = firstId; // reset nextId
}

/*======== MATCHES ========*/

function createMatch(mname){
    S.matches.push({
        id: S.nextMatchId++,
        teams: [],
        date: new Date(dateInput.value)
    });
}



// ---------------------------------
// -------- EVENTS HANDLERS --------
// ---------------------------------

/*======== PLAYERS ========*/

playerNameInput.addEventListener("keydown",(event)=>{
    if(event.key == "Enter"){
        const newName = playerNameInput.value.trim();
        if(newName == "") return;
        createPlayer(newName);
        render();
        playerNameInput.value = "";
        playerNameInput.focus();
    }
});

addPlayerBtn.addEventListener("click", ()=>{
    const newName = playerNameInput.value.trim();
    if(newName == "") return;
    createPlayer(newName);
    render();
    playerNameInput.value = "";
    playerNameInput.focus();
});

delPlayerBtn.addEventListener("click", ()=>{
    const itemsToDelete = [];

    for(const li of playersList.children){ 
        if(li.querySelector(".checkbox").checked){
            itemsToDelete.push(Number(li.dataset.id));
        }
    }
    deletePlayers(itemsToDelete);
    render();

});

delAllPlayersBtn.addEventListener("click", ()=>{
    deleteAllPlayers();
    render();
});

/*======== TEAMS ========*/

teamNameInput.addEventListener("keydown",(event)=>{
    if(event.key == "Enter"){
        const newTeam = teamNameInput.value.trim();
        if(newTeam == "") return;
        createTeam(newTeam);
        render();
        teamNameInput.value = "";
        teamNameInput.focus();
    }
});

addTeamBtn.addEventListener("click", ()=>{
    const newTeam = teamNameInput.value.trim();
    if(newTeam == "") return;
    createTeam(newTeam);
    render();
    teamNameInput.value = "";
    teamNameInput.focus();
});

delTeamBtn.addEventListener("click", ()=>{
    const itemsToDelete = [];

    for(const li of teamsList.children){ 
        if(li.querySelector(".checkbox").checked){
            itemsToDelete.push(Number(li.dataset.id));
        }
    }
    deleteTeams(itemsToDelete);
    render();

});

delAllTeamsBtn.addEventListener("click", ()=>{
    deleteAllTeams();
    render();
});


//