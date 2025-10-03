export function getTable(memo: string, returnBoolean: boolean=false): string | boolean{
    const tableIndex = memo.lastIndexOf('TABLE ');
    if (tableIndex !== -1) {
        if (returnBoolean) {
            return true;
        }
        const afterTable = memo.substring(tableIndex + 'TABLE '.length);
        const match = afterTable.match(/^(\d+)/);
        if (match && match[1]) {
            return match[1];
        }
    }

    return returnBoolean ? false : 'no table information found';
}