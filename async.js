function getAsyncFunction() {
    return new Promise((resolve) => {
        setTimeout(()=> {
            resolve("Student Details");
            
        }, 2000);
    });
}
async function display(){
    console.log("Fetching Student Details...");
    let result = await getAsyncFunction();
    console.log(result);
    console.log("Program completed");
}
display();