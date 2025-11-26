#include <bits/stdc++.h>
using namespace std;

// vector<int> pairSum(vector<int> nums, int target) {
//     int n = nums.size();
//     vector<int> ans;
//     int i=0 , j=n-1;
//     while(i<j) {
//         int pairSum = nums[i] + nums[j];
//         if(pairSum < target) {
//             i++;
//         }
//         else if(pairSum<target) {
//             j--;
//         }
//         else {
//             ans.push_back(i);
//             ans.push_back(j);
//             return ans;
//         }
//     }
    
// }
//     int main() {
// //         vector<int>nums = {2,7,9,11};
// //         int target=20;
    
// //    vector<int> ans = pairSum(nums,target);
// //    cout<< ans[0] <<" "<<ans[1];

// }
vector<int> nums;


int main() {
    vector<int>nums = {1,1,2,2,1};
    int n = nums.size();
    int ans = nums[0];
    int freq = 1;
    sort(nums.begin(),nums.end()) ;
    for(int i=1;i<n;i++){
        
        
        if(nums[i]==nums[i-1]) {
            freq++;
        }
        else {
            freq = 1; ans = nums[i];
        } if(freq=n/2) {
            cout<<ans;
        }
        
    }
    

    return 0;
}

 