class Solution {
    /**
     * @param {number[][]} grid
     * @return {number}
     */
    orangesRotting(grid: number[][]): number {
        const rows = grid.length;
        const cols = grid[0].length;

        let fresh = 0;
        const rottenQueue: [number, number][] = [];

        for(let r = 0; r < rows; r++) {
            for(let c = 0; c < cols; c++) {
                if(grid[r][c] === 1) fresh++;
                else if(grid[r][c] === 2) rottenQueue.push([r,c]);
            }
        }

        if(fresh === 0) return 0;
        let minutes = 0;

        const directions = [[1, 0], [0, 1], [0, -1], [-1, 0]];

        while(rottenQueue.length > 0 && fresh > 0) {
            const levelSize = rottenQueue.length;
            minutes++;

            for(let k = 0; k < levelSize; k++) {
                const [r, c] = rottenQueue.shift();

                for(const [dr, dc] of directions) {
                    const nr = dr + r;
                    const nc = dc + c;

                    if(nr >= 0 && nc >= 0 && nr < rows && nc < cols && grid[nr][nc] === 1) {
                        grid[nr][nc] = 2;
                        fresh--;
                        rottenQueue.push([nr, nc]);
                    }
                }
            }
        }

        return fresh === 0 ? minutes : -1;
    }
}
