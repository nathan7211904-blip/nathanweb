// // const loader = document.getElementById("loader");
// const progressBar = document.getElementById("progressBar");
// const percentage = document.getElementById("percentage");

// let progress = 0;

// // Start loading animation
// const loading = setInterval(() => {
    
//     if (progress < 90) {
//         progress += 1;
        
//         progressBar.style.width = progress + "%";
//         percentage.textContent = progress;
//     }

// }, 40);

// // Wait for actual page resources
// window.addEventListener("load", () => {

//     clearInterval(loading);

//     // Complete remaining progress
//     let finalProgress = progress;

//     const finishLoading = setInterval(() => {

//         finalProgress += 1;

//         progressBar.style.width = finalProgress + "%"
//         percentage.textContent = finalProgress 

//         if (finalProgress >= 100) {

//             clearInterval(finishLoading);

//             setTimeout(() => {
//                 loader.classList.add("hide");
//                 document.body.style.overflow = "auto";
//             }, 1000);

//         }

//     }, 30);

//     setTimeout(()=>{
//           window.location.href='./second.html'

//     },4000)
        
// });


