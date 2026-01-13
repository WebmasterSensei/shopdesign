<template>
  <div>
    <div id="app">
      <!-- Navbar -->
      <nav
        class="backdrop-blur-lg  via-slate-800 to-slate-900 shadow-lg sticky top-0 z-50"
      >
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div class="flex justify-between items-center h-16">
            <div class="flex items-center">
              <button
                class="md:hidden mr-4 text-white hover:text-gray-300 transition-colors"
                @click="isMobileMenuOpen = !isMobileMenuOpen"
              >
                <svg
                  v-if="!isMobileMenuOpen"
                  class="w-6 h-6"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M4 6h16M4 12h16M4 18h16"
                  ></path>
                </svg>
                <svg
                  v-else
                  class="w-6 h-6"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M6 18L18 6M6 6l12 12"
                  ></path>
                </svg>
              </button>
              <h1 class="text-2xl font-bold text-white">ShopHub</h1>
            </div>

            <div class="hidden md:flex space-x-8">
              <a
                href="#"
                class="text-gray-300 hover:text-white transition-colors"
                >Home</a
              >
              <a
                href="#products"
                class="text-gray-300 hover:text-white transition-colors"
                >Products</a
              >
              <a
                href="#"
                class="text-gray-300 hover:text-white transition-colors"
                >About</a
              >
              <a
                href="#"
                class="text-gray-300 hover:text-white transition-colors"
                >Contact</a
              >
            </div>

            <button
              class="relative p-2 hover:bg-slate-700 rounded-full transition-colors"
              @click="isCartOpen = !isCartOpen"
            >
              <svg
                class="w-6 h-6 text-white"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"
                ></path>
              </svg>
              <span
                v-if="cartItemCount > 0"
                class="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center"
              >
                {{ cartItemCount }}
              </span>
            </button>
          </div>
        </div>

        <!-- Mobile Menu -->
        <div
          v-if="isMobileMenuOpen"
          class="md:hidden bg-slate-800 border-t border-slate-700"
        >
          <div class="px-2 pt-2 pb-3 space-y-1">
            <a
              href="#"
              class="block px-3 py-2 text-gray-300 hover:text-white hover:bg-slate-700 rounded transition-colors"
              >Home</a
            >
            <a
              href="#products"
              class="block px-3 py-2 text-gray-300 hover:text-white hover:bg-slate-700 rounded transition-colors"
              >Products</a
            >
            <a
              href="#"
              class="block px-3 py-2 text-gray-300 hover:text-white hover:bg-slate-700 rounded transition-colors"
              >About</a
            >
            <a
              href="#"
              class="block px-3 py-2 text-gray-300 hover:text-white hover:bg-slate-700 rounded transition-colors"
              >Contact</a
            >
          </div>
        </div>
      </nav>

      <!-- Hero Section -->
      <!-- <div class="bg-gradient-to-r from-indigo-600 to-purple-600 text-white">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-24">
          <div class="text-center">
            <h2 class="text-4xl sm:text-5xl md:text-6xl font-bold mb-4">
              Discover Amazing Products
            </h2>

            <h1 ref="title">Hello Nuxt</h1>
            <p class="text-xl sm:text-2xl mb-8 text-indigo-100">
              Shop the latest trends with unbeatable prices
            </p>
            <a
              href="#products"
              class="inline-block bg-white text-indigo-600 px-8 py-3 rounded-full font-semibold hover:bg-gray-100 transition"
            >
              Shop Now
            </a>
          </div>
        </div>
      </div> -->
      
      <div
        id="carousel"
        class="relative lg:h-screen overflow-hidden carousel-bg bg-gradient-to-br from-black-600 via-slate-950 to-slate-600"
      >
        <div
          class="absolute inset-0 bg-gradient-to-r from-black/60 to-transparent z-0"
        ></div>

        <div
          class="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-24"
        >
          <div class="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <!-- Left Side: Product Info -->
            <div class="text-white space-y-6">
              <div class="carousel-item">
                <h3
                  class="text-sm font-semibold uppercase tracking-wider text-indigo-200"
                  id="brand"
                >
                </h3>
                <h2
                  class="text-2xl sm:text-5xl md:text-3xl font-bold mt-2 mb-4"
                  id="productName"
                >
                </h2>
                <p
  class="text-xl sm:text-2xl text-indigo-100 mb-6 line-clamp-5"
  id="description"
>
 
</p>

                <div class="flex items-baseline gap-4 mb-8">
                  <span class="text-5xl font-bold" id="price">$199</span>
                  <span
                    class="text-2xl line-through text-indigo-200"
                    id="oldPrice"
                    ></span
                  >
                </div>
                <div class="flex gap-4">
                  <a
                    href="#products"
                    class="inline-block bg-white text-indigo-600 px-8 py-3 rounded-full font-semibold hover:bg-gray-100 transition transform hover:scale-105"
                  >
                  {{ loading ? 'Loading...' : 'Shop Now' }}
                  </a>
                  <button
                    @click="nextSlide()"
                    class="inline-block bg-transparent border-2 border-white text-white px-8 py-3 rounded-full font-semibold hover:bg-white hover:text-indigo-600 transition"
                  >
                   {{ loading ? 'Loading...' : 'View Product' }}
                  </button>
                </div>
              </div>
            </div>

            <!-- Right Side: Product Image -->
            <div class="relative">
              <div class="carousel-item flex justify-center">
                <img
                  id="productImage"
                  src=""
                  :alt="loading ? 'loading...' : 'product'"
                  class="rounded-lg h-96 transform hover:scale-105 transition duration-300"
                />
              </div>
            </div>
          </div>

          <!-- Carousel Indicators -->
          <!-- <div class="flex justify-center gap-1 mt-12">
            <button
              v-for="item in products"
              :key="item"
              @click="goToSlide(item.id)"
              class="indicator w-2 h-2 rounded-full bg-white transition"
            ></button>
          </div> -->

          <!-- Navigation Arrows -->
          <button
            @click="prevSlide()"
            class="absolute left-4 top-1/2 -translate-y-1/2 z-20 bg-white/20 hover:bg-white/30 text-white p-3 rounded-full backdrop-blur-sm transition"
          >
            <svg
              class="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M15 19l-7-7 7-7"
              ></path>
            </svg>
          </button>
          <button
            @click="nextSlide()"
            class="absolute right-4 top-1/2 -translate-y-1/2 z-20 bg-white/20 hover:bg-white/30 text-white p-3 rounded-full backdrop-blur-sm transition"
          >
            <svg
              class="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M9 5l7 7-7 7"
              ></path>
            </svg>
          </button>
        </div>
      </div>

      <!-- Search Bar -->
      <div
        class="max-w-7xl mx-autosm:px-6 m-auto lg:px-8 -mt-6 relative z-10 py-10"
      >
        <div class="backdrop-blur-md rounded-full shadow-lg p-4">
          <div class="relative">
            <svg
              class="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
              ></path>
            </svg>
            <input
              type="text"
              placeholder="Search products..."
              class="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-indigo-500"
              v-model="searchTerm"
            />
          </div>
        </div>
      </div>

      <!-- Products Grid -->
      <div id="products" class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h3 class="text-3xl font-bold mb-8">Our Products</h3>

        <Motion
          as="ul"
          :variants="container"
          initial="hidden"
          animate="visible"
          :transition="{
            duration: 0.3,
            type: 'spring',
            stiffness: 260,
            damping: 20,
            delay: 0.3,
          }"
          class="grid-cols-2 p-2 md:grid-cols-3 lg:grid-cols-4 gap-1 grid"
        >
          <Motion
            v-for="(product, item) in filteredProducts"
            :key="item"
            :variants="items"
            :transition="{
              delay: 0.8 + item * 0.2,
            }"
            class="rounded-xl bg-gradient-to-br from-black  to-slate-800 backdrop-blur-md origin-center "
          >
            <div
              class="h-36 md:h-64 lg:h-64 flex items-center justify-center p-4"
            >
              <img
                :src="product.image"
                :alt="product.title"
                class="max-h-26 md:max-h-full md:max-w-full lg:max-h-full lg:max-w-full rounded-2xl object-contain transition-transform duration-300 ease-in-out hover:scale-150"
              />
            </div>
            <div class="p-4 rounded-b-2xl">
              <p class="text-xs text-white font-semibold uppercase mb-2">
                {{ product.category }}
              </p>
              <h4
                class="font-semibold text-sm text-gray-100 mb-2 h-12 md:text-lg lg:text-lg overflow-hidden"
              >
                {{ product.title }}
              </h4>
              <div
                class="mt-4 flex flex-col items-start gap-0 md:flex-row md:justify-between md:items-center"
              >
                <span class="text-2xl font-bold text-gray-300 animate-pulse">
                  ${{ product.price.toFixed(2) }}
                </span>
                <button
                  @click="addToCart(product)"
                  class="w-full lg:w-36 bg-blue-950 text-white px-4 py-2 rounded-full hover:bg-slate-700 transition-colors cursor-pointer"
                >
                  Add to Cart
                </button>
              </div>
            </div></Motion
          >
        </Motion>

        <!-- <div v-if="loading" class="text-center py-12">
          <div
            class="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600"
          ></div>
        </div>

        <div
          v-else
          class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
        >
          <div
            v-for="product in filteredProducts"
            :key="product.id"
            class="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition"
          >
            <div class="h-64 bg-gray-100 flex items-center justify-center p-4">
              <img
                :src="product.image"
                :alt="product.title"
                class="max-h-full max-w-full object-contain"
              />
            </div>
            <div class="p-4">
              <p class="text-xs text-indigo-600 font-semibold uppercase mb-2">
                {{ product.category }}
              </p>
              <h4 class="font-semibold text-gray-800 mb-2 h-12 overflow-hidden">
                {{ product.title }}
              </h4>
              <div class="flex items-center justify-between mt-4">
                <span class="text-2xl font-bold text-indigo-600"
                  >${{ product.price.toFixed(2) }}</span
                >
                <button
                  @click="addToCart(product)"
                  class="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition"
                >
                  Add to Cart
                </button>
              </div>
            </div>
          </div>
        </div>

        <div
          v-if="!loading && filteredProducts.length === 0"
          class="text-center py-12"
        >
          <p class="text-gray-500 text-lg">
            No products found matching your search.
          </p>
        </div> -->
      </div>

      <!-- Cart Sidebar -->
      <div
        v-if="isCartOpen"
        class="fixed inset-0 z-50"
        @click="isCartOpen = false"
      >
        <div class="absolute inset-0 bg-black bg-opacity-50"></div>
        <div
          class="absolute right-0 top-0 h-full w-full sm:w-96 bg-white shadow-xl"
          @click.stop
        >
          <div class="p-6 h-full flex flex-col">
            <div class="flex justify-between items-center mb-6">
              <h3 class="text-2xl font-bold">Shopping Cart</h3>
              <button
                @click="isCartOpen = false"
                class="text-gray-500 hover:text-gray-700"
              >
                <svg
                  class="w-6 h-6"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M6 18L18 6M6 6l12 12"
                  ></path>
                </svg>
              </button>
            </div>

            <div
              v-if="cart.length === 0"
              class="flex-1 flex items-center justify-center"
            >
              <p class="text-gray-500">Your cart is empty</p>
            </div>

            <div v-else class="flex-1 overflow-y-auto">
              <div
                v-for="item in cart"
                :key="item.id"
                class="flex gap-4 mb-4 pb-4 border-b"
              >
                <img
                  :src="item.image"
                  :alt="item.title"
                  class="w-20 h-20 object-contain bg-gray-100 rounded"
                />
                <div class="flex-1">
                  <h4 class="font-semibold text-sm mb-1">{{ item.title }}</h4>
                  <p class="text-indigo-600 font-bold">
                    ${{ item.price.toFixed(2) }}
                  </p>
                  <div class="flex items-center gap-2 mt-2">
                    <button
                      @click="updateQuantity(item.id, -1)"
                      class="w-6 h-6 rounded-full bg-gray-200 hover:bg-gray-300 flex items-center justify-center"
                    >
                      <svg
                        class="w-4 h-4"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          stroke-linecap="round"
                          stroke-linejoin="round"
                          stroke-width="2"
                          d="M20 12H4"
                        ></path>
                      </svg>
                    </button>
                    <span class="w-8 text-center">{{ item.quantity }}</span>
                    <button
                      @click="updateQuantity(item.id, 1)"
                      class="w-6 h-6 rounded-full bg-gray-200 hover:bg-gray-300 flex items-center justify-center"
                    >
                      <svg
                        class="w-4 h-4"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          stroke-linecap="round"
                          stroke-linejoin="round"
                          stroke-width="2"
                          d="M12 4v16m8-8H4"
                        ></path>
                      </svg>
                    </button>
                    <button
                      @click="removeFromCart(item.id)"
                      class="ml-auto text-red-500 hover:text-red-700"
                    >
                      <svg
                        class="w-5 h-5"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          stroke-linecap="round"
                          stroke-linejoin="round"
                          stroke-width="2"
                          d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                        ></path>
                      </svg>
                    </button>
                  </div>
                </div>
              </div>
            </div>

            <div v-if="cart.length > 0" class="border-t pt-4 mt-4">
              <div class="flex justify-between items-center mb-4">
                <span class="text-lg font-semibold">Total:</span>
                <span class="text-2xl font-bold text-indigo-600"
                  >${{ cartTotal.toFixed(2) }}</span
                >
              </div>
              <button
                class="w-full bg-indigo-600 text-white py-3 rounded-lg font-semibold hover:bg-indigo-700 transition"
              >
                Checkout
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
<script setup>
import { Motion } from "@oku-ui/motion";
import { computed, ref, onMounted } from "vue";

const products = ref([]);
const cart = ref([]);
const isCartOpen = ref(false);
const isMobileMenuOpen = ref(false);
const searchTerm = ref("");
const loading = ref(true);
const container = {
  hidden: { opacity: 1, scale: 0 },
  visible: {
    opacity: 1,
    scale: 1,
  },
};
const currentSlide = ref(1);

const updateCarousel = () => {
  const product = products.value[currentSlide.value];

  document.getElementById("brand").textContent = product?.category;
  document.getElementById("productName").textContent = product?.title;
  document.getElementById("description").textContent = product?.description;
  document.getElementById("price").textContent = product?.price;
  document.getElementById("oldPrice").textContent = product?.oldPrice;
  document.getElementById("productImage").src = product?.image;

  // Update background with gradient overlay
  const carousel = document.getElementById("carousel");

  carousel.style.backgroundImage = `linear-gradient(to right, rgba(15, 23, 42, 0.8), rgba(30, 41, 59, 0.6)), url('${product?.image}')`;

  carousel.style.backgroundSize = "cover";
  carousel.style.backgroundPosition = "";

  // Update indicators
  const indicators = document.querySelectorAll(".indicator");

  indicators.forEach((indicator, index) => {
    if (index === currentSlide.value) {
      indicator.className =
        "indicator w-3 h-3 rounded-full bg-white transition";
    } else {
      indicator.className =
        "indicator w-3 h-3 rounded-full bg-white/50 transition";
    }
  });
};

const nextSlide = () => {
  currentSlide.value = (currentSlide.value + 1) % products?.value.length;
  updateCarousel();
  // console.log(currentSlide.value);
};

const prevSlide = () => {
  currentSlide.value =
    (currentSlide.value - 1 + products.value?.length) % products?.value.length;
  updateCarousel();
};

const goToSlide = (index) => {
  updateCarousel();
  currentSlide.value = index;
};

// Auto-advance carousel every 5 seconds
const items = {
  hidden: { y: 20, opacity: 0, scale: 0.85 },
  visible: {
    y: 0,
    opacity: 1,
  },
};

const filteredProducts = computed(() => {
  return products.value.filter(
    (product) =>
      product.title.toLowerCase().includes(searchTerm.value.toLowerCase()) ||
      product.category.toLowerCase().includes(searchTerm.value.toLowerCase())
  );
});

const cartItemCount = computed(() => {
  return cart.value.reduce((sum, item) => sum + item.quantity, 0);
});

const cartTotal = computed(() => {
  return cart.value.reduce((sum, item) => sum + item.price * item.quantity, 0);
});

const fetchProducts = async () => {
  try {
    const response = await fetch("https://fakestoreapi.com/products");
    products.value = await response.json();
    loading.value = false;
    updateCarousel();
  } catch (error) {
    console.error("Error fetching products:", error);
    loading.value = false;
  }
};

const addToCart = (product) => {
  const existingItem = cart.value.find((item) => item.id === product.id);
  if (existingItem) {
    existingItem.quantity++;
  } else {
    cart.push({ ...product, quantity: 1 });
  }
};

const updateQuantity = (id, delta) => {
  const item = cart.value.find((item) => item.id === id);
  if (item) {
    item.quantity += delta;
    if (item.quantity <= 0) {
      removeFromCart(id);
    }
  }
};
const removeFromCart = (id) => {
  cart.value = cart.value.filter((item) => item.id !== id);
};

onMounted(() => {
  updateCarousel();
  fetchProducts();
});
</script>

<style>
.carousel-item {
  transition: opacity 0.5s ease-in-out;
}
.carousel-bg {
  transition: background-image 0.5s ease-in-out;
}
</style>
