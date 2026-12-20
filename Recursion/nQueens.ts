const SIZE = 4
let board: string[][] = Array.from( { length: SIZE }, () => Array.from( { length: SIZE }, () => '.' ) )
let result: string[][] = []

const isSafe = ( row: number, column: number ): boolean => {

    // Horizontal check
    for( let j = 0; j < SIZE; j++ ) if( board[ row ][j] === 'Q' ) return false

    // Vertical check
    for( let i = 0; i < SIZE; i++ ) if( board[i][ column ] === 'Q' ) return false

    // Left diagonal check ( upper )
    for( let i = row, j = column; i >= 0 && j >= 0; i--, j-- ) 
        if( board[i][j] === 'Q' ) return false

    // Right diagonal check ( upper )
    for( let i = row, j = column; i >= 0 && j < SIZE; i--, j++ ) 
        if( board[i][j] === 'Q' ) return false

    return true

}

const nQueens = ( row: number ): boolean => {

    if( row === SIZE ) {
        
        result = board.map( row => [ ...row ] )
        return true

    }

    for( let column = 0; column < SIZE; column++ ) {

        if( isSafe( row, column ) ) {

            board[ row ][ column ] = 'Q'
            if( nQueens( row + 1 ) ) return true
            board[ row ][ column ] = '.'

        }

    }

    return false

}

nQueens(0)
console.log( result )