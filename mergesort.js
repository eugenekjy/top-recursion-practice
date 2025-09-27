function mergeSort(arr) {
    //base case: array is left with 1 or 0 elements are already sorted
    if (arr.length <= 1) return arr;

    const mid = Math.floor(arr.length / 2);
    //recursively sort left half
    const left = mergeSort(arr.slice(0, mid));
    const right = mergeSort(arr.slice(mid));

    const result = [];
    let i = 0, j = 0;

    while (i < left.length && j < right.length) {
        if (left[i] < right[j]) {
            result.push(left[i]);
            i++;
        }   else {
            result.push(right[j]);
            j++;
        }
    }

    return result.concat(left.slice(i).concat(right.slice(j)));
}