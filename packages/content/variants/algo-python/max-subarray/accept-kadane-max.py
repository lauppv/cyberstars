def best_run(nums):
    here = best = nums[0]
    for x in nums[1:]:
        here = max(x, here + x)
        best = max(best, here)
    return best


print(best_run([int(t) for t in input().split()]))
