<template>
  <div class="layout">
    <Header />
    <main class="main">
      <RouterView />
    </main>
    <Footer />
  </div>
</template>

<script>
import Header from "./components/Header.vue"
import Footer from "./components/Footer.vue"
import { useTodos } from "@/stores/todos"     // <-- import store

export default {
  components: {
    Header,
    Footer
  },

  mounted() {
    const todos = useTodos()
    todos.startDeadlineChecker()
  }
}
</script>
