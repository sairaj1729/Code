function card(title ,cname, views , duration ,monthsOld ,thumbnail){
     let viewStr;
     if(views<1000000){
        viewStr= views/1000 + "k";
     }
     else if(views>=1000000){
        viewStr= views/1000000 + "M";
     }
     if(views<1000){
        viewStr = views;
     }


    let html=`<div class="container">
    <div class="card">

        <div class="image">
            <img src="${thumbnail}">
            <div class="capsule">${duration}</div>
        </div>
        <div class="text">
            <h1>${title}</h1>
            <p>${cname} . ${viewStr} views . ${monthsOld} months ago</p>
        </div>
    </div>
</div>`

  document.querySelector(".container").innerHTML= document.querySelector(".container").innerHTML + html;
}

card("Sigma Web Development Course - Tutorial #7","CodeWithHarry", 1239248,  "14:53" , "3",  "https://i.ytimg.com/vi/tVzUXW6siu0/hqdefault.jpg?sqp=-oaymwEcCPYBEIoBSFXyq4qpAw4IARUAAIhCGAFwAcABBg==&rs=AOn4CLACwWOixJVrKLFindK92kYMgTcQbw" )

