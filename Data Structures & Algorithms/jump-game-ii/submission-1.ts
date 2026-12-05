class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    jump(nums: number[]): number {
        let jumps = 0, currentEnd = 0, farthestIndex = 0;

        for(let i = 0; i < nums.length-1; i++) {
            farthestIndex = Math.max(farthestIndex, i + nums[i]);

            if(i === currentEnd) {
                jumps++;
                currentEnd = farthestIndex;
            }
        }

        return jumps;
    }
}
