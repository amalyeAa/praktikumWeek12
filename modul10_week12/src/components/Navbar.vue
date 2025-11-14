<template>
<nav class="relative bg-white-800/50 after:pointer-events-none after:absolute after:inset-x-0 after:bottom-0 after:h-px after:bg-white/10">
  <div class="mx-auto max-w-7xl px-2 sm:px-6 lg:px-8">
    <div class="relative flex h-16 items-center justify-between">

      <div class="absolute inset-y-0 left-0 flex items-center sm:hidden">
        <button type="button" command="--toggle" commandfor="mobile-menu"
          class="relative inline-flex items-center justify-center rounded-md p-2 text-gray-400 hover:bg-white/5 hover:text-white">
          <svg class="size-6 in-aria-expanded:hidden" viewBox="0 0 24 24" stroke="currentColor">
            <path d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
          </svg>
        </button>
      </div>

      <div class="flex flex-1 items-center justify-center sm:items-stretch sm:justify-start">
        <div class="flex shrink-0 items-center">
          <img src="https://i.pinimg.com/736x/42/69/67/4269678e9de50e24b979d6bf8e36bacc.jpg" class="h-8 w-auto" />
        </div>

        <div class="hidden sm:ml-6 sm:block">
          <div class="flex space-x-4">

            <router-link
              to="/"
              class="rounded-md px-3 py-2 text-sm font-medium"
              :class="$route.path === '/' ? 'bg-yellow-400 text-white' : 'text-gray-300 hover:bg-white/5 hover:text-black'"
            >
              Home
            </router-link>

            <router-link
              to="/contact"
              class="rounded-md px-3 py-2 text-sm font-medium"
              :class="$route.path === '/contact' ? 'bg-yellow-400 text-white' : 'text-gray-300 hover:bg-white/5 hover:text-black'"
            >
              Contact
            </router-link>

          </div>
        </div>
      </div>

    </div>
  </div>

  <el-disclosure id="mobile-menu" hidden class="block sm:hidden">
    <div class="space-y-1 px-2 pt-2 pb-3">

      <router-link
        to="/"
        class="block rounded-md px-3 py-2 text-base font-medium"
        :class="$route.path === '/' ? 'bg-gray-950/50 text-white' : 'text-gray-300 hover:bg-white/5 hover:text-white'"
      >
        Home
      </router-link>

      <router-link
        to="/contact"
        class="block rounded-md px-3 py-2 text-base font-medium"
        :class="$route.path === '/contact' ? 'bg-gray-950/50 text-white' : 'text-gray-300 hover:bg-white/5 hover:text-white'"
      >
        Contact
      </router-link>

    </div>
  </el-disclosure>
</nav>
</template>
