export function getTable(memo: string, returnBoolean: boolean=false): string | boolean{
    const tableIndex = memo.lastIndexOf('TABLE ');
    if (tableIndex === -1) {
        return returnBoolean ? false : 'no table information found';
    }
    
    // Extract substring starting after 'TABLE '
    const afterTable = memo.substring(tableIndex + 'TABLE '.length);
    
    // Extract digits until the next space
    const match = afterTable.match(/^(\d+) /);
    
    if (returnBoolean) {
        return true;
    }
    
    // Return the captured digits if found, otherwise return a message
    return match ? match[1] : 'no table number found';
}