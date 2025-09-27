const categoryContainer = document.getElementById('categoryContainer');
const plantsContainer = document.getElementById('plantsContainer');
const cartContainer = document.getElementById('cartContainer');
const priceCount = document.getElementById('priceCount');
const plantDetailsModal = document.getElementById('plantDetailsModal');
const modalContainer = document.getElementById('modalContainer');
const allTrees = document.getElementById('allTrees');

let yourCart = [];

// Load Categories
const loadCategory = () => {
  fetch('https://openapi.programming-hero.com/api/categories')
    .then(res => res.json())
    .then(data => {
      const categories = data.categories;
      showCategory(categories);
    })
    .catch(err => {
      console.log(err);
    });
};

// show categories
const showCategory = categories => {
  categories.forEach(cat => {
    categoryContainer.innerHTML += `
        <li id="${cat.id}" class="p-2 w-full list-none rounded mb-1  hover:bg-[#15803d] hover:text-white cursor-pointer">${cat.category_name}</li>
        `;
  });

  categoryContainer.addEventListener('click', e => {
    const allLi = document.querySelectorAll('li');
    allLi.forEach(li => {
      li.classList.remove('text-white');
      li.classList.remove('bg-[#166534]');
    });

    if (e.target.localName === 'li') {
      showLoading();

      e.target.classList.add('text-white');
      e.target.classList.add('bg-[#166534]');
      loadPlantsByCategory(e.target.id);
    }
  });
};

// load all plants
const loadAllPlants = () => {
  fetch('https://openapi.programming-hero.com/api/plants')
    .then(res => res.json())
    .then(data => {
      showPlantsByCategory(data.plants);
    });
};

// button all plants



// load plants by category
const loadPlantsByCategory = id => {
  fetch(`https://openapi.programming-hero.com/api/category/${id}`)
    .then(res => res.json())
    .then(data => {
      showPlantsByCategory(data.plants);
    })
    .catch(err => {
      console.log(err);
    });
};

const showPlantsByCategory = plants => {
  plantsContainer.innerHTML = '';
  plants.forEach(plant => {
    plantsContainer.innerHTML += `
      <div class="">
        <div id="${plant.id}" class="p-3 bg-white rounded-lg">
          <img src="${plant.image}" class="w-full h-80 object-cover rounded-lg" />
          <h1 class="my-3 font-semibold text-lg">${plant.name}</h1>
          <p class="text-sm">${plant.description}</p>

          <div class="flex justify-between mt-2">
            <p class="bg-[#dcfce7] text-[#15803d] rounded-full px-3 py-1 flex justify-center items-center text-sm font-semibold">${plant.category}</p>
            <span class="font-bold text-lg">$<span>${plant.price}</span></span>
          </div>
            <button class="btn bg-[#15803d] text-white border-none rounded-full w-full mt-5">Add to Cart</button>
        </div>
      </div>
      `;
  });
};

// cart
plantsContainer.addEventListener('click', e => {
  const title = e.target.parentNode.children[1].innerText;
  if (e.target.innerText === 'Add to Cart') {
    alert(`${title} has added to the cart`);
    handleYourCart(e);
  }
  if (e.target.innerText === title) {
    handleModal(e);
  }
});

const handleYourCart = e => {
  const title = e.target.parentNode.children[1].innerText;
  const id = e.target.parentNode.id;
  const price = Number(
    e.target.parentNode.children[3].children[1].children[0].innerText
  );
  yourCart.push({
    title: title,
    id: id,
    price: price,
  });

  showYourCart(yourCart);
};

// show cart
const showYourCart = yourCart => {
  cartContainer.innerHTML = '';
  let total = 0;

  yourCart.forEach(cart => {
    total += cart.price;
    cartContainer.innerHTML += `
    <div  class="bg-[#f0fdf4] p-2 mb-2 rounded-lg flex justify-between items-center">
      <div class="">
        <h3 class="font-medium">${cart.title}</h3>
        <p class="text-xs text-gray-400">$<span>${cart.price}</span> <i class="fa-solid fa-xmark"></i> 1</p>
      </div>
        <i onclick="handleRemoveCart('${cart.id}')" class="fa-solid fa-xmark text-sm text-gray-400"></i>
      </div>  
    `;
  });

  priceCount.innerText = total;
};

const handleRemoveCart = cartID => {
  const filteredCart = yourCart.filter(cart => cart.id !== cartID);
  console.log(filteredCart);
  yourCart = filteredCart;
  showYourCart(yourCart);
};

// handle modal
const handleModal = e => {
  const id = e.target.parentNode.id;

  fetch(`https://openapi.programming-hero.com/api/plant/${id}`)
    .then(res => res.json())
    .then(data => {
      showDetailsModal(data.plants);
    })
    .catch(err => {
      console.log(err);
    });
};

// show modal
const showDetailsModal = plants => {
  console.log(plants);
  plantDetailsModal.showModal();

  modalContainer.innerHTML = `
  <h1 class="text-xl font-bold">${plants.name}</h1>
  <img class="my-2 max-h-80 w-full object-cover rounded" src="${plants.image}"/>
  <p class="font-bold">Category: <span class="font-normal">${plants.category}</span></p>
  <p class="font-bold">Price: <span class="font-normal">$${plants.price}</span></p>
  <p class="font-bold">Description: <span class="font-normal">${plants.description}</span> </p>
  `;
};

// loading
const showLoading = () => {
  plantsContainer.innerHTML = `
  <section id="spinner" class="flex justify-center items-center col-span-full py-20 pb-120">
    <span class="loading loading-dots loading-l"></span>
  </section>
  `;
};

loadCategory();
loadAllPlants();
