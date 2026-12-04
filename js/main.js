/*
    - Modifica team: creo team con accanto pulsante modifica,
    tramite event delegation io ogni team con il pulsante 
    lo creo dentro un container sempre presente nel dom. 
    Quando clicco il pulsante, si attiva il listener collegato
    al container e non al pulsante (event delegation) e quindi tramite 
    event.target individuo il pulsante che ho premuto che contiene anche 
    (tramite setAttribute) un data-id e quindi risalgo al team.
    closest() mi serve per individuare il primo elemento con 
    una data classe, se target non è il pulsante ma un oggetto annidato
    lui nella gerarchia sale fino a che non trova elemento con quella classe.
    
    DA IMPLEMENTARE:
    - modifica team
    - implementare modo per vedere players del team
    - elimina match 
    - render di match
    FIXES:
    - inserire return in tutte le funzioni
    - controllare quando serve arrayfrom
    - quando cancello i giocatori, rimangono i riferimenti nei team
    - sistemare contenuto team section che si comporta in modo anomalo quando il nome del team è lungo
    - l'elenco dei giocatori in squadra rimane anche se cancello la squadra
*/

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
const teamPlayersList = document.querySelector('#team-players-list');
const playersDetails = document.querySelector('.players-details');
const playersDropdown = document.querySelector(".players-dropdown");

const matchNameInput = document.querySelector('.match-input');
const addMatchBtn = document.querySelector('.add-match-btn');
const t1Selector = document.querySelector(".team1-selector");
const t2Selector = document.querySelector(".team2-selector");
const dateInput = document.querySelector(".match-date");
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
            <label>
                <input type="checkbox" class="checkbox">
                ${p.name}
            </label>
        `;
        playersList.appendChild(newItem);
    });
}

function renderTeams(){
    teamsList.textContent = "";
    S.teams.forEach(t => {
        const newItem = document.createElement('LI');
        newItem.setAttribute("data-id", t.id);
        newItem.innerHTML = `
            <label>
                <input type="checkbox" class="checkbox">
                ${t.name}
            </label>
            <input type="button" value="Modifica" class="item-btn">
            <input type="button" value="Mostra" class="item-btn">
        `;
        teamsList.appendChild(newItem);
    });
}

function renderMatches(){
    matchesList.textContent = "";
    S.matches.forEach(m => {
        const newItem = document.createElement('LI');
        newItem.setAttribute();
        newItem.innerHTML = `
            <label>
                <input type="checkbox" class="checkbox">
                ${m.name}
            </label>
        `;
        matchesList.appendChild(newItem);
    });
}
 
function renderTeamSelector(){
    // empty selectors
    t1Selector.length = 1;
    t2Selector.length = 1;
    // iterate teams to fill selectors
    S.teams.forEach(t => {
        const option = document.createElement('OPTION');
        option.value = t.id;
        option.textContent = t.name;
        t1Selector.appendChild(option);
        t2Selector.appendChild(option.cloneNode(true));
    });
}

function renderPlayerDropdown(){
    playersDropdown.textContent = "";
    S.players.forEach(p => {
        const label = document.createElement('LABEL');
        label.innerHTML = `
            <input type="checkbox" value="${p.id}" class="checkbox"> 
            ${p.name}
        `;
        playersDropdown.appendChild(label);
    });
}

function resetDetailsDropdownMenu(){
    playersDetails.querySelectorAll('.input[type="checkbox"]')
    .forEach((checkbox) => {
        checkbox.checked = false;
    });

    playersDetails.open = false;
}

function renderPlayersOfTeam(team){
    const players = team.players;
    teamPlayersList.textContent = "";
    document.querySelector('#team-players-container h3').textContent = `
        Giocatori ${team.name}
    `;
    players.forEach((p)=>{
        const li = document.createElement('LI');
        li.textContent = p.name;
        teamPlayersList.appendChild(li);
    });
}

function render(){
    renderPlayers();
    renderPlayerDropdown();
    renderTeams();
    renderTeamSelector();
    resetDetailsDropdownMenu();
    //renderMatches();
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

    delPlayersFromTeams(pidList);
}

function deleteAllPlayers(){
    S.players.length = 0; // svuota array
    S.nextPlayerId = firstId; // reset del nextId
    S.teams.forEach(t => {
        t.players.length = 0;
    });
}

function delPlayersFromTeams(pidList){
    S.teams.forEach(t => {
        t.players = t.players.filter((p) => !pidList.includes(p.id));
    });
}

/*======== TEAMS ========*/

function createTeam(tname, players){
    S.teams.push({
        id: S.nextTeamId++,
        name: tname,
        players: players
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

function getSelectedPlayers(){
    const ids = Array.from(
        playersDropdown.querySelectorAll('.checkbox:checked')
    ).map((cb)=>Number(cb.value));

    const selPlayers = [];

    ids.forEach(pid => { 
        const i = S.players.findIndex(p => p.id === pid);
        if (i!==-1){
            selPlayers.push(S.players[i]);   
        }
    });
    return selPlayers;
}

/*======== MATCHES ========*/

function createMatch(mname, t1, t2){
    S.matches.push({
        id: S.nextMatchId++,
        name: mname,
        teams: [t1, t2],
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
        createTeam(newTeam, getSelectedPlayers());
        render();
        teamNameInput.value = "";
        teamNameInput.focus();
    }
});

addTeamBtn.addEventListener("click", ()=>{
    const newTeam = teamNameInput.value.trim();
    if(newTeam == "") return;
    createTeam(newTeam, getSelectedPlayers());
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
    document.querySelector('#team-players-container h3').textContent = "Giocatori squadra";
    deleteAllTeams();
    render();
});

// handle teams items buttons (edit and show buttons) events
teamsList.addEventListener("click", (event)=>{
    const btn = event.target.closest(".item-btn");
    if (!btn) return;
    const li = btn.closest('li')
    if (!li) return;

    const teamId = Number(li.dataset.id);

    if (btn.value === "Mostra"){
        const team = S.teams.find(t => t.id === teamId);
        renderPlayersOfTeam(team);
    }
    else if (btn.value === "Modifica"){
        // logica Modifica per `team`
    }
});


/*======== MATCHES ========*/

matchNameInput.addEventListener("keydown",(event)=>{
    if(event.key == "Enter"){
        let newMatch = matchNameInput.value.trim();
        const foundTeam1 = S.teams.find(t => String(t.id) === t1Selector.value);
        const foundTeam2 = S.teams.find(t => String(t.id) === t2Selector.value);
        if(newMatch == ""){
            newMatch = foundTeam1.name + " vs " + foundTeam2.name;
        }
        createMatch(newMatch, foundTeam1, foundTeam2);
        render();
        matchNameInput.value = "";
        matchNameInput.focus();
    }
});

addMatchBtn.addEventListener("click", ()=>{
    let newMatch = matchNameInput.value.trim();
    const foundTeam1 = S.teams.find(t => String(t.id) === t1Selector.value);
    const foundTeam2 = S.teams.find(t => String(t.id) === t2Selector.value);
    if(newMatch == ""){
        newMatch = foundTeam1.name + " vs " + foundTeam2.name;
    }
    createMatch(newMatch, foundTeam1, foundTeam2);
    render();
    matchNameInput.value = "";
    matchNameInput.focus();
});

t1Selector.addEventListener("change", (event) => {
    const selectedOptId = event.target.value;
    Array.from(t2Selector.options).forEach(opt => {
        if(!opt.value)
            return;
        opt.disabled = selectedOptId === opt.value;
    });
});

t2Selector.addEventListener("change", (event) => {
    const selectedOptId = event.target.value;
    Array.from(t1Selector.options).forEach(opt => {
        if(!opt.value)
            return;
        opt.disabled = selectedOptId === opt.value;
    });
});




