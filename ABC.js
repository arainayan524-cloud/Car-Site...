const searchInput = document.getElementById("searchInput");
const searchBtn = document.getElementById("searchBtn");
const carContainer = document.getElementById("carContainer");
const resultText = document.getElementById("resultText");
const filterButtons = document.querySelectorAll("#filters button");

class Car {
  constructor(brand, model, price, image) {
    this.brand = brand;
    this.model = model;
    this.price = price;
    this.image = image;
  }

  get searchText() {
    return `${this.brand} ${this.model}`.toLowerCase();
  }
}

class CarStore {
  constructor(cars) {
    this.cars = cars;
    this.selectedBrand = "all";
    this.searchValue = "";
  }

  setBrand(brand) {
    this.selectedBrand = brand.toLowerCase();
    this.render();
    this.updateFilterState();
  }

  setSearch(value) {
    this.searchValue = value.toLowerCase().trim();
    this.render();
  }

  getFilteredCars() {
    return this.cars.filter((car) => {
      const brandMatch =
        this.selectedBrand === "all" ||
        car.brand.toLowerCase() === this.selectedBrand;
      const searchMatch = car.searchText.includes(this.searchValue);
      return brandMatch && searchMatch;
    });
  }

  updateResultText(count) {
    const brandText =
      this.selectedBrand === "all"
        ? "all brands"
        : `${this.selectedBrand[0].toUpperCase()}${this.selectedBrand.slice(1)}`;
    const queryText = this.searchValue ? ` matching \"${this.searchValue}\"` : "";
    resultText.textContent = `${count} car${count === 1 ? "" : "s"} found in ${brandText}${queryText}`;
  }

  updateFilterState() {
    filterButtons.forEach((button) => {
      const isActive = button.textContent.toLowerCase() === this.selectedBrand;
      const shouldBeActive = this.selectedBrand === "all"
        ? button.textContent.toLowerCase() === "all"
        : isActive;
      button.classList.toggle("active", shouldBeActive);
    });
  }

  render() {
    const filteredCars = this.getFilteredCars();

    if (filteredCars.length === 0) {
      carContainer.innerHTML = `
        <div class="empty-state">
          <h3>No car found</h3>
          <p>Try changing the search text or select a different brand filter.</p>
        </div>
      `;
      this.updateResultText(0);
      return;
    }

    carContainer.innerHTML = filteredCars
      .map(
        (car) => `
          <article class="car-card ${car.brand.toLowerCase()}">
            <div class="card-image-wrap">
              <img src="${car.image}" alt="${car.brand} ${car.model}">
              <span class="brand-chip">${car.brand}</span>
            </div>
            <div class="car-content">
              <h3>${car.brand} ${car.model}</h3>
              <p class="car-price">${car.price}</p>
            </div>
          </article>
        `
      )
      .join("");

    this.updateResultText(filteredCars.length);
  }
}

const carsData = [
  new Car(
    "Toyota",
    "Corolla",
    "PKR 18 Lac",
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTTiUX5bfqcaL6hRcFk88UYwQj40QwsyO6Yxg&s"
  ),
  new Car(
    "Honda",
    "Civic",
    "PKR 30 Lac",
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRJgbRuWj0Hw4atCcxV7GR47933EZUSDD8TqOzwMiAQzgNnZwS2"
  ),
  new Car(
    "Suzuki",
    "Alto",
    "PKR 12 Lac",
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSiuARA78uA1RbX4kgi3X562jgmCbm_VLSaxA&s"
  ),
  new Car(
    "Hyundai",
    "Elantra",
    "PKR 55 Lac",
    "https://imgd.aeplcdn.com/664x374/n/cw/ec/41138/elantra-exterior-right-front-three-quarter.jpeg?q=80"
  ),
  new Car(
    "BMW",
    "X5",
    "PKR 3.5 Crore",
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSl8hLKlfOTUbVT2DT5sVwu4xhXBNOuKAnZtw&s"
  ),
  new Car(
    "BMW",
    "M5",
    "PKR 10 Crore",
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTgiDzynE_AvTnBz7oV9QdEu1oJr6gGkkWX2Q&s"
  )
];

const carStore = new CarStore(carsData);
carStore.render();
carStore.updateFilterState();

searchInput.addEventListener("input", () => {
  carStore.setSearch(searchInput.value);
});

searchBtn.addEventListener("click", () => {
  carStore.setSearch(searchInput.value);
});

function filterBrand(brand) {
  carStore.setBrand(brand);
}

window.filterBrand = filterBrand;
