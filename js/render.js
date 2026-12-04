/* ******************** */
/* ***** Graphics ***** */
/* ******************** */

import {S} from "./logic.js";
// export functions needed out of this file render(), renderPlayersOfTeam(team)

const playersList = document.querySelector('.players-list');

const teamsList = document.querySelector('.teams-list');
const teamPlayersList = document.querySelector('#team-players-list');
const playersDetails = document.querySelector('.players-details');
const playersDropdown = document.querySelector(".players-dropdown");

const t1Selector = document.querySelector(".team1-selector");
const t2Selector = document.querySelector(".team2-selector");
const matchesList = document.querySelector('.matches-list');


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

export function renderPlayersOfTeam(team){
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

export function render(){
    renderPlayers();
    renderPlayerDropdown();
    renderTeams();
    renderTeamSelector();
    resetDetailsDropdownMenu();
    //renderMatches();
    console.log(S);
}
