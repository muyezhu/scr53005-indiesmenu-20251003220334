export function getTable(memo: string, returnBoolean: boolean=false): string | boolean{
    const tableIndex = memo.lastIndexOf('TABLE ');
    if (tableIndex === -1) {
        return returnBoolean ? false : 'no table information found';
    }

    const tableSubstring = memo.substring(tableIndex + 'TABLE '.length);
    const match = tableSubstring.match(/^(\d+)(?=\s|$)/);

    if (!match) {
        return returnBoolean ? false : 'no table information found';
    }

    return returnBoolean ? true : match[1];
}