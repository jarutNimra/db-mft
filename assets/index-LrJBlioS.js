(function(){const r=document.createElement("link").relList;if(r&&r.supports&&r.supports("modulepreload"))return;for(const t of document.querySelectorAll('link[rel="modulepreload"]'))e(t);new MutationObserver(t=>{for(const a of t)if(a.type==="childList")for(const l of a.addedNodes)l.tagName==="LINK"&&l.rel==="modulepreload"&&e(l)}).observe(document,{childList:!0,subtree:!0});function i(t){const a={};return t.integrity&&(a.integrity=t.integrity),t.referrerPolicy&&(a.referrerPolicy=t.referrerPolicy),t.crossOrigin==="use-credentials"?a.credentials="include":t.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function e(t){if(t.ep)return;t.ep=!0;const a=i(t);fetch(t.href,a)}})();const o=async()=>{let s="";try{s=(await(await fetch("http://localhost:3004/menu")).json()).map(e=>e.dropdown.length>0?`<li>
                    <details>
                    <summary class='capitalize'>${e.title}</summary>
                    <ul class="p-2 bg-base-100 w-40 z-1">
                        ${e.dropdown.map(t=>`<li><a class='capitalize' href=${t.link}>${t.title}</a></li>`).join(" ")}
                    </ul>
                    </details>
                    </li>`:`<li><a class='capitalize' href=${e.link}>${e.title}</a></li>`),document.querySelector(".menu-list").innerHTML=s.join(" ")}catch(r){console.log(r.message)}},n=async()=>{let s="";try{s=(await(await fetch("http://localhost:3004/products")).json()).map(e=>`<div class="card bg-base-100 w-96 shadow-sm">
          <figure>
            <img
              src=${e.image}
              alt="Shoes"
              class="w-[500px] object-cover h-[400px]"
            />
          </figure>
          <div class="card-body">
            <h2 class="card-title">${e.title}</h2>
            <h2 class="card-title">${e.price}</h2>
            <h2 class="card-title">${e.category}</h2>
            <p>
            ${e.description}
            </p>
            <div class='flex justify-between'>
                        <h2 class="card-title">${e.rating.rate}</h2>
                        <h2 class="card-title">${e.rating.count}</h2>
            </div>
            <div class="card-actions justify-end">
              <button class="btn btn-primary">Buy Now</button>
            </div>
          </div>
        </div>`),document.querySelector(".products-item").innerHTML=s.join(" ")}catch(r){console.log(r.message)}},c=async()=>{let s="";try{s=(await(await fetch("http://localhost:3004/slider")).json()).map(e=>`<div class="swiper-slide"><img src=${e.image} /></div>`),document.querySelector(".swiper-wrapper").innerHTML=s.join(" ")}catch(r){console.log(r.message)}};function d(){new Swiper(".mySwiper",{spaceBetween:0,centeredSlides:!0,autoplay:{delay:2500,disableOnInteraction:!1},pagination:{el:".swiper-pagination",clickable:!0},navigation:{nextEl:".swiper-button-next",prevEl:".swiper-button-prev"},pagination:{el:".swiper-pagination"}})}async function u(){await o(),await c(),await n(),d()}u();
