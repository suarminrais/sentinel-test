<template>
  <div class="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-900 via-slate-900 to-black p-6">

    <!-- Glass Card -->
    <div class="w-full max-w-xl h-[85vh] flex flex-col rounded-3xl border border-white/10 backdrop-blur-xl bg-white/5 shadow-2xl overflow-hidden">

      <!-- Header -->
      <header class="px-6 py-4 border-b border-white/10 flex items-center justify-between">
        <h1 class="text-white font-semibold text-lg tracking-wide">
          💬 Realtime Chat
        </h1>

        <span class="text-xs text-white/60">
          Connected
        </span>
      </header>

      <!-- Messages -->
      <main class="flex-1 overflow-y-auto px-4 py-6 space-y-3">

        <div
          v-for="(msg,i) in messages"
          :key="i"
          class="flex"
          :class="msg.id === socketId ? 'justify-end' : 'justify-start'"
        >
          <div
            class="px-4 py-2 rounded-2xl text-sm max-w-[75%] transition-all duration-300"
            :class="msg.id === socketId
              ? 'bg-indigo-500 text-white shadow-lg shadow-indigo-500/30'
              : 'bg-white/10 text-white backdrop-blur-md border border-white/10'"
          >
            {{ msg.text }}
            <div class="text-[10px] opacity-50 mt-1">
              {{ new Date(msg.createdAt).toLocaleTimeString() }}
            </div>
          </div>
        </div>
      </main>

      <!-- Input -->
      <footer class="p-4 border-t border-white/10">

        <div class="flex items-center gap-3 bg-white/5 border border-white/10 rounded-2xl px-3 py-2 backdrop-blur-lg">

          <input
            v-model="message"
            @keyup.enter="sendMessage"
            placeholder="Type a message..."
            class="flex-1 bg-transparent text-white placeholder:text-white/40 outline-none"
          />

          <button
            @click="sendMessage"
            class="px-4 py-2 rounded-xl bg-indigo-500 hover:bg-indigo-600 text-white text-sm font-medium transition-all duration-200 shadow-lg shadow-indigo-500/40 active:scale-95"
          >
            Send
          </button>

        </div>

      </footer>

    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from "vue"
import { io, Socket } from "socket.io-client"

interface Message {
  id: string
  text: string
  createdAt: number
}

type ServerToClientEvents = {
  receive_message: (msg: Message) => void
}

type ClientToServerEvents = {
  send_message: (msg: Message) => void
}

const socket: Socket<ServerToClientEvents, ClientToServerEvents> =
  io("http://localhost:3000", {
    autoConnect: true,
  })

const message = ref("")
const messages = ref<Message[]>([])
const socketId = ref<string>("")

function sendMessage() {
  if (!message.value.trim() || !socketId.value) return

  const msg: Message = {
    id: socketId.value,
    text: message.value,
    createdAt: Date.now(),
  }

  socket.emit("send_message", msg)
  message.value = ""
}

onMounted(() => {
  socket.on("connect", () => {
    socketId.value = socket.id!
  })

  socket.on("receive_message", (msg) => {
    messages.value.push(msg)
  })
})
</script>

