
// // profileform page
// const ProfileForm = document.querySelector("#profile-form");
   
//     ProfileForm.addEventListener('click',formprofile);
    
// function formprofile() {
//     console.log('uday');
//     const FormProfilePage = document.createElement("div");
//     FormProfilePage.classList.add("formprofilepage");
//      document.body.appendChild(FormProfilePage);
//       FormProfilepageContent(FormProfilePage);
//     }
   

//    function FormProfilepageContent(container){
    
//    const ProfileSectionOne=  document.createElement("div");
//    ProfileSectionOne.classList.add("profile-section-one");
//    container.appendChild(ProfileSectionOne);

//    const welcome = document.createElement("h1");
//    welcome.classList.add("welcome");
//    welcome.textContent= "welcome";
//    ProfileSectionOne.appendChild(welcome);
  
//     // Description line
//     const description_section_one = document.createElement("p");
//     description_section_one.textContent = "To access account and manage orders";
//     ProfileSectionOne.appendChild(description_section_one);

   
//         console.log('usay');
           
//    const ProfileSectionTwo=  document.createElement("div");
//    ProfileSectionTwo.classList.add("profile-section-two");
//         container.appendChild(ProfileSectionTwo);
       
//            const ProfileSectionThree=  document.createElement("div");
//    ProfileSectionThree.classList.add("profile-section-three");
//         container.appendChild(ProfileSectionThree);
//     };
// profile-form
// formcontainer
const ProfileForm= document.querySelector("#profile-form");
const formcontainer = document.querySelector(".formcontainer");
ProfileForm.addEventListener('click',openprofileform);
function openprofileform(){
  formcontainer.classList.toggle("open");
  console.log("uday");
}




const dynamic_item_conatiner = document.querySelector(".dynamic_item_conatiner");
dynamic_item_conatiner.style.backgroundColor = "#f5f5f5";
dynamic_item_conatiner.style.display = "grid"


let item =  {
  item_img : 'https://carltonlondon.co.in/cdn/shop/files/fje1816_4.jpg?v=1756969153&width=1100',
  company_name: "Carlton London ",
  item_type: "Rhodium-Plated CZ ",
  rating:{
    stars:2.5,
    noOfreview: 1300,
  },
  price:{
  price_rs: 550,
  // discount: "Rs 1045 ",
  }

}
const one_item = document.querySelector(".one_item");
one_item.innerHTML = `<div class="card">
      <img src=${item.item_img} />
      <h4>${item.company_name}</h4>
      <p>${item.item_type}</p>
       <div class="rating">${item.rating.stars}⭐  | ${item.rating.noOfreview}k</div>
      <div class="price">Rs ${item.price.price_rs} <span>Rs 1045</span></div>
      <button>Add to Bag</button>
    </div>    
      <div class="card">
      <img src="https://carltonlondon.co.in/cdn/shop/files/fje1816_4.jpg?v=1756969153&width=1100" />
      <h4>Carlton London</h4>
      <p>Rhodium-Plated CZ Floral Studs</p>
      <div class="rating">⭐ 4.5 | 1.4k</div>
      <div class="price">Rs 606 <span>Rs 1045</span></div>
      <button>Add to Bag</button>
    </div>
    `
  // item_1.style.display = "flex";

