/*
    in getSelectedPlayers() attualmente leggi 
    playersDropdown.querySelectorAll('.checkbox:checked') e 
    in createMatch() leggi dateInput.value. 
    Quando sposti in logic.js, è più pulito passare 
    quei valori come parametri alla funzione (es. getSelectedPlayers(dropdownEl) o 
    direttamente selectedIds, e createMatch(mname, t1, t2, dateValue)), 
    così logic.js non dipende da variabili del DOM.
*/

const playersDropdown = document.querySelector(".players-dropdown");

const firstId = 1;
 
// esportazione nominata (non predefinita)
const S = {
    players: [],
    teams: [],
    matches: [],
    nextPlayerId: firstId,
    nextTeamId: firstId,
    nextMatchId: firstId
};

/* ******************* */
/* ***** PLAYERS ***** */
/* ******************* */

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

/* ******************* */
/* ****** TEAMS ****** */
/* ******************* */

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

/* ******************* */
/* ***** MATCHES ***** */
/* ******************* */

function createMatch(mname, t1, t2, dateInput){
    S.matches.push({
        id: S.nextMatchId++,
        name: mname,
        teams: [t1, t2],
        date: dateInput.value ? new Date(dateInput.value) : new Date()
    });
}

function deleteAllMatches(){
    S.matches.length = 0;
    S.nextMatchId = firstId;
}

export {S, createPlayer, deletePlayers, deleteAllPlayers, createTeam, deleteTeams, deleteAllTeams, getSelectedPlayers, createMatch, deleteAllMatches};