import "./events.js";

/*  
    DA IMPLEMENTARE:
    - cambiare tutto il sistema di visualizzazione degli elenchi
    - implementare modifica team (ovvero aggiungi e rimuovi giocatori)
    - implementare modo per vedere players del team
    - implementare elimina match 
    - implementare che quando creo match devo per forza mettere squadre e non vuote

    FIXES:
    - in getSelectedPlayers() attualmente leggo playersDropdown.querySelectorAll('.checkbox:checked') e in createMatch() leggo dateInput.value. 
      Quando sposto in logic.js, è più pulito passare quei valori come parametri alla funzione (es. getSelectedPlayers(dropdownEl) o 
      direttamente selectedIds, e createMatch(mname, t1, t2, dateValue)), così logic.js non dipende da variabili del DOM.
    - quando creo un match mi viene a vs a in automatico nei team selector
    - inserire return in tutte le funzioni
    - controllare quando serve arrayfrom
    - quando cancello i giocatori, rimangono i riferimenti nei team
    - sistemare contenuto team section che si comporta in modo anomalo quando il nome del team è lungo
    - l'elenco dei giocatori in squadra rimane anche se cancello la squadra
*/