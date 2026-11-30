class Solution {
    /**
     * @param {number[][]} matrix
     * @return {void}
     */
    rotate(matrix: number[][]): void {
        for(let i = 0; i < matrix.length; i++) {
            for(let j = i + 1; j < matrix.length; j++) {
                [matrix[i][j], matrix[j][i]] = [matrix[j][i], matrix[i][j]];
            }
        }

        for(let i = 0; i < matrix.length; i++) {
            matrix[i].reverse();
        }
    }
}
