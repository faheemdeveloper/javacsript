const nextImage=document.querySelector(".next")

const imagecontainere1=document.querySelector(".imagecontainer")

const img1=document.querySelectorAll("img")

let currentimage=1;
let timeout;

nextImage.addEventListener("click",()=>
{
    currentimage++;
    updateimage();
})
updateimage()

function updateimage()
{
    if(currentimage > img1.length)
    {
        currentimage=1;
    }
    else if(currentimage < 1)
    {
        currentimage=img1.length;
    }

    imagecontainere1.style.transform=`translateX(-${(currentimage-1)*500}px)`
    timeout=setTimeout(()=>
{
    currentimage++;
    clearTimeout(timeout);
    updateimage();
},3000)

}

const previousimage=document.querySelector(".preview")
previousimage.addEventListener("click",()=>
{
    currentimage--;
    clearTimeout(timeout);
    updateimage();
});



