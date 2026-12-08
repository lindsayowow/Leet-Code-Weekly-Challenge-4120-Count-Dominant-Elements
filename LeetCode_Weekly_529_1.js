/**
 * @param {number[]} nums
 * @return {number}
 */

var countDominantElements = function(nums) {
    let dominantCount = nums.reduce((dominant,num,i) => {
        if (nums.length === 1) { 
            return 1; 
        }
        else if (i===0) {
            if (nums[i] >= nums[i+1]) {
                return dominant +1;
            }
        }
        else if (i === (nums.length -1)) { 
            if (nums[i] >= nums[i-1]) {
                return dominant +1;
            }
        }
        else if (nums[i] >= ((nums[i-1])+(nums[i+1]))/2) {
            return dominant +1;
            }
        return dominant;
    }
    ,0);
    return dominantCount;
};

let nums = [1, 2, 3, 4];

console.log(countDominantElements(nums));