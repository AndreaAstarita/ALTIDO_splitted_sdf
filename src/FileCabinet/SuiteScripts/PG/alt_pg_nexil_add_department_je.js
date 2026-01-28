/**
 * Module Description
 * 
 * Version    Date            Author           Remarks
 * 1.00       07 jun 2023     M3G
 *
 */
function afterCreateRow(journalEntry, options) {
    nlapiLogExecution('debug', 'sono fuori dall IF sul tipo di JE', options.jeType);
    if (options.jeType == 'SplitPayment') {
        try {
            nlapiLogExecution('debug', 'Sono entrato nel try');
            journalEntry.setCurrentLineItemValue('line', 'department', 1113);  // Cambia campo e valore
            nlapiLogExecution('debug', 'ho assegnato il valore');
        } catch (e) { 
            nlapiLogExecution('debug', 'Errore di inserimento del departmentin JE:', e);
        }
    }
}
function beforeCommitRow(journalEntry, options) {
}
function beforeSave(journalEntry, options) {
    nlapiLogExecution('debug', 'sono entrato nel beforeSave');
  //  journalEntry.setFieldValue('approvalstatus', 2); // Questo solo se hai il flusso approvativo per le JE.    
}
