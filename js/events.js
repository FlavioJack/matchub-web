import {S, createPlayer, deletePlayers, deleteAllPlayers, createTeam, deleteTeams, deleteAllTeams, getSelectedPlayers, createMatch, deleteAllMatches} from "./logic.js";
import {render, renderPlayersOfTeam} from "./render.js";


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
const addMatchBtn = document.querySelector('.add-match-btn');
const delAllMatchesBtn = document.querySelector('.del-allmatches-btn');
const t1Selector = document.querySelector(".team1-selector");
const t2Selector = document.querySelector(".team2-selector");
const dateInput = document.querySelector(".match-date");


/* ******************* */
/* ***** PLAYERS ***** */
/* ******************* */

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

/* ******************* */
/* ****** TEAMS ****** */
/* ******************* */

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
        /*
            prendi i giocatori selezionati
        */
    }
});


/* ******************* */
/* ***** MATCHES ***** */
/* ******************* */

matchNameInput.addEventListener("keydown",(event)=>{
    if(event.key == "Enter"){
        let newMatch = matchNameInput.value.trim();
        const foundTeam1 = S.teams.find(t => String(t.id) === t1Selector.value);
        const foundTeam2 = S.teams.find(t => String(t.id) === t2Selector.value);
        if(newMatch == ""){
            newMatch = foundTeam1.name + " vs " + foundTeam2.name;
        }
        createMatch(newMatch, foundTeam1, foundTeam2, dateInput);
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
    createMatch(newMatch, foundTeam1, foundTeam2, dateInput);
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


delAllMatchesBtn.addEventListener("click", ()=>{
    deleteAllMatches();
    render();
});




