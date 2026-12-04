import "./events.js";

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
    
    - in getSelectedPlayers() attualmente leggi 
      playersDropdown.querySelectorAll('.checkbox:checked') e 
      in createMatch() leggi dateInput.value. 
      Quando sposti in logic.js, è più pulito passare 
      quei valori come parametri alla funzione (es. getSelectedPlayers(dropdownEl) o 
      direttamente selectedIds, e createMatch(mname, t1, t2, dateValue)), 
      così logic.js non dipende da variabili del DOM.

    - inserire return in tutte le funzioni
    - controllare quando serve arrayfrom
    - quando cancello i giocatori, rimangono i riferimenti nei team
    - sistemare contenuto team section che si comporta in modo anomalo quando il nome del team è lungo
    - l'elenco dei giocatori in squadra rimane anche se cancello la squadra
*/