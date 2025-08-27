const input = document.querySelector("input")
const btn = document.querySelector("button")
const qrcode = document.getElementById("qrcode")
const container = document.querySelector(".container")


btn.addEventListener('click',()=>{
    const inputval = input.value;
    new QRCode(qrcode,{
        text: inputval,
        width: 128,
        height: 128,
    });

    container.classList.add("hide")
    document.querySelector(".res").classList.remove('hide')
})
const dl = document.querySelector("#download")

dl.addEventListener('click',()=>{
    const img =qrcode.querySelector("img")|| qrcode.querySelector("canvas")

    if(img){
        const url = img.src || img.toDataURL(`image/png`)
        const a = document.createElement("a")
        a.href = url;
        a.download = `${input.value}.png`;
        a.click();
    }
})