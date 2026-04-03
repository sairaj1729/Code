document.addEventListener("DOMContentLoaded" ,function(){
    const searchButton =document.getElementById("search-btn");
    const userNameInput =document.getElementById("user-input");
    const statsContainer =document.querySelector(".stats-container");
    const easyPorgressCircle =document.querySelector(".easy-progress");
    const mediumPorgressCircle =document.querySelector(".medium-progress");
    const hardPorgressCircle =document.querySelector(".hard-progress");
    const easyLabel =document.getElementById("easy-label");
    const mediumLabel =document.getElementById("medium-label");
    const hardLabel =document.getElementById("hard-label");
    const cardStatsContainer =document.querySelector(".stats-cards"); 
    



    async function fetchUserDetails(username) {
        const url=`https://leetcode-stats-api.herokuapp.com/${username}`;
        // this is aternative way by post request to leetcode 

        

        try{
            searchButton.textContent="searching..."
            searchButton.disabled=true;
            const response=await fetch(url);

            // not warking post req
            // const proxyUrl = 'https://cors-anywhere.herokuapp.com/' 
            // const targetUrl = 'https://leetcode.com/graphql/';
            
            // const myHeaders = new Headers();
            // myHeaders.append("content-type", "application/json");

            // const graphql = JSON.stringify({
            //     query: "\n    query userSessionProgress($username: String!) {\n  allQuestionsCount {\n    difficulty\n    count\n  }\n  matchedUser(username: $username) {\n    submitStats {\n      acSubmissionNum {\n        difficulty\n        count\n        submissions\n      }\n      totalSubmissionNum {\n        difficulty\n        count\n        submissions\n      }\n    }\n  }\n}\n    ",
            //     variables: { "username": `${username}` }
            // })
            // const requestOptions = {
            //     method: "POST",
            //     headers: myHeaders,
            //     body: graphql,
            // };

            // const response = await fetch(proxyUrl+targetUrl, requestOptions);
            if (!response.ok) {
                throw new Error("Unable To fetch the user details")
            }
            const parsedData=await response.json();
            console.log(parsedData);
            displayUserData(parsedData);

        }
        catch(error){
            statsContainer.innerHTML=`<p>No Data Found</p>`
        }
        finally{
            searchButton.textContent="Search";
            searchButton.disabled=false;
        }
    }
    
    function updateProgress(solved,total,label,circle){
        const progressDegree=(solved/total)*100;
        circle.style.setProperty("--progress-degree" ,`${progressDegree}%`);
        label.textContent=`${solved}/${total}`;
    }

    function displayUserData(parsedData){
        const totalQuestions=parsedData.totalQuestions;
        const totalEasy=parsedData.totalEasy;
        const totalMedium=parsedData.totalMedium;
        const totalHard=parsedData.totalHard;
        const totalSolved=parsedData.totalSolved;
        const easySolved=parsedData.easySolved;
        const mediumSolved=parsedData.mediumSolved;
        const hardSolved=parsedData.hardSolved;

        updateProgress(easySolved,totalEasy,easyLabel,easyPorgressCircle);
        updateProgress(mediumSolved,totalMedium,mediumLabel,mediumPorgressCircle);
        updateProgress(hardSolved,totalHard,hardLabel,hardPorgressCircle);
    }

    function validateUsername(username){
        if(username.trim() === ""){
            alert("Please Enter username");
            return false;
        }

        const regex=/^[a-zA-Z0-9]([a-zA-Z0-9-_]{0,13}[a-zA-Z0-9])?$/;
        const isMatching=regex.test(username);
        if (!isMatching) {
            alert("Invalid Username")
        }
        return isMatching;
    }
    searchButton.addEventListener('click', function(){
        const username=userNameInput.value;
        console.log(username);
        if (validateUsername(username)) {
            fetchUserDetails(username);
        }
    })
})