const searchInput=document.getElementById("searchInput");
const searchBtn=document.getElementById("searchBtn");
const searchResult=document.querySelector(".searchResult");
const uploadMore=document.getElementById("uploadMore");


const accessKey="61K8gflQNWxnjM7JYjfh5LqkDWIolDN61B0wN3i_dh4";

let keyword=""
let page=1

async function searchImage() {
    const keyword =searchInput.value;
    const url=`https://api.unsplash.com/search/photos?page=${page}&query=${keyword}&client_id=${accessKey}&per_page=12`;

    let response = await fetch(url);
    let data =await response.json();

    console.log(data);

    if(page===1){
        searchResult.innerHTML=""
    }

    let results=data.results;
    results.map((result)=>{
        let image=document.createElement("img");
        image.src=result.urls.small;
        let imgLinks=document.createElement("a");
        imgLinks.href=result.links.html;


        imgLinks.appendChild(image);
        searchResult.appendChild(imgLinks);
    })

    uploadMore.style.display="flex";
    

}

searchBtn.addEventListener("click",(e)=>{
    e.preventDefault();
    page=1;
    searchImage();

})

uploadMore.addEventListener("click",()=>{
    page++;
    searchImage();
})
