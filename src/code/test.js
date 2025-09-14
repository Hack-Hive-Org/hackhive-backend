const fs = require("fs");
const input = fs.readFileSync('input.txt',"utf-8").trim().split("\n");
for(const line of input){
    testing(line);
}
function testing(ans){
    console.log("Hello, your answer is : ",ans);
}

//console.log("Returned Statement from Function ", testing("Sumit is the best coder."))